# SonarQube Server

> **Level:** Intermediate · Self host SonarQube Community Build for code quality and security checks.

## In one line

Raise kernel and file limits for its embedded Elasticsearch, give it a PostgreSQL database, run it as a `sonar` user on port 9000, or just use the Docker image.

## Real-life analogy

A building inspector who checks every new floor (commit) for cracks (bugs), fire risks (vulnerabilities) and messy wiring (code smells).

## Why it exists

Catch bugs, security hotspots, duplication and low test coverage before merge, and fail the pipeline through a quality gate.

## How it works

Kernel and limits (SonarQube's embedded Elasticsearch refuses to start without them):

```bash
sudo tee /etc/sysctl.d/99-sonarqube.conf <<'EOF2'
vm.max_map_count=524288
fs.file-max=131072
EOF2
sudo sysctl --system
```

Database: SonarQube supports PostgreSQL, SQL Server and Oracle. MySQL support was removed years ago, so older guides that use MySQL will not work with current versions.

```bash
sudo apt install -y postgresql openjdk-17-jre unzip
sudo -u postgres psql -c "CREATE USER sonar WITH PASSWORD 'Change-Me-1';"
sudo -u postgres psql -c "CREATE DATABASE sonarqube OWNER sonar;"
```

Unpack the zip from the SonarQube download page into `/opt/sonarqube`, create a `sonar` user, chown, and set in `conf/sonar.properties`:

```properties
sonar.jdbc.username=sonar
sonar.jdbc.password=Change-Me-1
sonar.jdbc.url=jdbc:postgresql://localhost/sonarqube
```

```ini
# /etc/systemd/system/sonarqube.service, [Service] part
Type=forking
User=sonar
ExecStart=/opt/sonarqube/bin/linux-x86-64/sonar.sh start
ExecStop=/opt/sonarqube/bin/linux-x86-64/sonar.sh stop
LimitNOFILE=131072
LimitNPROC=8192
```

Check the Java version the SonarQube release asks for (recent ones run on Java 17 or 21).

## Small example

Fastest lab setup:

```bash
sudo sysctl -w vm.max_map_count=524288
docker run -d --name sonarqube -p 9000:9000 sonarqube:community
```

Open `http://<ip>:9000`, log in admin / admin, change the password.

## Hands-on: more code and commands

```bash
tail -f /opt/sonarqube/logs/sonar.log /opt/sonarqube/logs/es.log
curl -s localhost:9000/api/system/status
```

## Real project use

Create a project token for CI, set the webhook to Jenkins, and define a quality gate (no new bugs, coverage on new code over 80 percent). The CI side is under CI/CD, "SonarQube in the Pipeline".

## Common mistakes

- `max virtual memory areas vm.max_map_count is too low` in es.log.
- Running as root: Elasticsearch refuses.
- Less than 4 GB RAM.

## Interview corner

<details><summary>What is a quality gate?</summary>

A set of pass or fail conditions on a project's analysis, usually on new code: no new blocker bugs or vulnerabilities, coverage above a threshold, duplication below a limit. CI can wait for it and fail the build.
</details>

## Quick revision

- sysctl vm.max_map_count, file and process limits.
- PostgreSQL, sonar user, port 9000.
- Or docker run sonarqube:community.
