# Spring Batch

> **Level:** Advanced · Import 2 million rows overnight, and if it crashes at row 1.4 million, restart from there.

## In one line

A `Job` has `Step`s; a chunk step reads items with an `ItemReader`, transforms them with an `ItemProcessor`, and writes them in chunks (say 1,000) with an `ItemWriter`, committing each chunk and storing progress in `JobRepository` tables so a failed job can restart where it stopped.

## Real-life analogy

Counting ballots in bundles of 1,000. After each bundle you write the total in a register. If the power goes out, you start again from the last bundle written in the register, not from ballot one.

## Why it exists

Big imports, exports and reconciliations need transactions per chunk, restart, skip of bad rows, and reporting. Hand-written loops usually get one of those wrong.

## How it works

- `JobRepository` (tables BATCH_JOB_INSTANCE, BATCH_JOB_EXECUTION, BATCH_STEP_EXECUTION...) records status and the read count.
- Same job + same parameters = same job instance; a FAILED instance can be restarted; a COMPLETED one can't run again with the same parameters.
- Chunk-oriented: read 1,000, process each, write the 1,000 in one transaction, update the step execution.
- Fault tolerance: `.faultTolerant().skip(FlatFileParseException.class).skipLimit(100).retry(DeadlockLoserDataAccessException.class).retryLimit(3)`.
- Scaling: multi-threaded step, partitioning (split by id range) or remote chunking.
- Run on startup (`spring.batch.job.enabled`), from a scheduler, or from a REST endpoint with `JobLauncher`.

## Small example

```java
@Configuration
class SettlementJobConfig {
    @Bean
    Job settlementJob(JobRepository repo, Step importStep) {
        return new JobBuilder("settlementJob", repo).start(importStep).build();
    }

    @Bean
    Step importStep(JobRepository repo, PlatformTransactionManager tx,
                    FlatFileItemReader<SettlementRow> reader,
                    ItemProcessor<SettlementRow, Payout> processor,
                    JdbcBatchItemWriter<Payout> writer) {
        return new StepBuilder("importStep", repo)
            .<SettlementRow, Payout>chunk(1_000, tx)
            .reader(reader)
            .processor(processor)          // return null to filter a row out
            .writer(writer)
            .faultTolerant()
            .skip(FlatFileParseException.class).skipLimit(100)
            .build();
    }
}
```

## Hands-on: more code and commands

```java
@Bean
FlatFileItemReader<SettlementRow> reader(@Value("#{jobParameters['file']}") Resource file) {
    return new FlatFileItemReaderBuilder<SettlementRow>()
        .name("settlementReader").resource(file).linesToSkip(1)
        .delimited().names("orderId", "restaurantId", "amount")
        .targetType(SettlementRow.class).build();
}

@Bean
JdbcBatchItemWriter<Payout> writer(DataSource ds) {
    return new JdbcBatchItemWriterBuilder<Payout>()
        .dataSource(ds)
        .sql("INSERT INTO payout(order_id, restaurant_id, amount) VALUES (:orderId, :restaurantId, :amount)")
        .beanMapped().build();
}

// Launch with parameters (a new date = a new job instance)
jobLauncher.run(settlementJob, new JobParametersBuilder()
    .addString("file", "file:/data/settlement-2026-12-19.csv")
    .addLocalDate("runDate", LocalDate.now()).toJobParameters());
```

```sql
SELECT job_execution_id, status, exit_code, start_time, end_time FROM batch_job_execution ORDER BY 1 DESC LIMIT 5;
SELECT step_name, read_count, write_count, skip_count, status FROM batch_step_execution WHERE job_execution_id = 812;
```

## Real project use

- Nightly restaurant payouts from settlement files.
- Bank statement reconciliation, data migrations, report exports.

## Common mistakes

- One giant transaction for the whole file.
- Chunk size 1 (slow) or 100,000 (huge rollbacks).
- Readers that are not restartable (keep state in the ExecutionContext; the built-in ones do).
- Running the same parameters again and wondering why it says "already complete".
- Doing remote API calls per item without batching or timeouts.

## Interview corner

<details><summary>How does restart work?</summary>

Each chunk commit also saves the step's read count in the JobRepository. On restart of the FAILED job instance, the reader skips to that position and continues with the next chunk.
</details>

<details><summary>Chunk vs tasklet step?</summary>

Chunk steps are for read, process, write over many items with a commit per chunk. A Tasklet is a single task, like deleting a temp folder or calling a stored procedure.
</details>

## Quick revision

- Job, Step, chunk(reader, processor, writer), JobRepository.
- Commit per chunk, restart from last commit, skip and retry limits.
- Job parameters identify an instance; partition to scale.
