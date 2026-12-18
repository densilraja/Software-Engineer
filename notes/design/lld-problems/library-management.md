# Design a Library Management System

> **Level:** Intermediate · Design a library: books vs physical copies, members, borrowing limits, due dates, returns, fines, reservations and search.

## In one line

A library system tracks titles and their physical copies, lends copies to members with due dates, and charges fines for late returns.

## Real-life analogy

Your college library. The catalogue card says "Clean Code, 3 copies". Each copy has its own barcode. The librarian stamps a due date on your card, won't issue a sixth book, and collects ₹5 a day if you're late.

## Why it exists

- **Without it:** a book is one object with a "borrowed" flag, so three copies of the same title can't be tracked, and fines are calculated by hand.
- **With it:** Book (title) and BookItem (copy) are separate, loans have due dates, and fine and limit rules are code.

## How it works

Each numbered step below matches one move in the animation above.

1. **Member** → **LibraryService** (`borrow 'Clean Code'`): Member limit and unpaid fines are checked first.
2. **LibraryService** → **Book** (`find copies`): A Book is the title; BookItems are physical copies with their own barcode.
3. **Book** → **BookItem #3** (`copy #3 AVAILABLE`): One available copy is picked and marked LOANED.
4. **LibraryService** → **Loan** (`due 1 Jan`): A loan records member, copy and due date.
5. **Member** → **LibraryService** (`return 4 Jan`): Returned three days late.
6. **Loan** → **Fine** (`3 × ₹5 = ₹15`): A fine is added. If someone reserved the book, they are notified it's ready.

## Small example

```java
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.*;

record Book(String isbn, String title) {}

class BookItem {
    final String barcode; final Book book; boolean loaned;
    BookItem(String barcode, Book book) { this.barcode = barcode; this.book = book; }
}

record Loan(String member, BookItem item, LocalDate due) {}

class Library {
    static final int MAX_BOOKS = 2, LOAN_DAYS = 14, FINE_PER_DAY = 5;
    private final List<BookItem> items = new ArrayList<>();
    private final Map<String, List<Loan>> loans = new HashMap<>();

    void add(BookItem i) { items.add(i); }

    String borrow(String member, String isbn, LocalDate today) {
        List<Loan> mine = loans.computeIfAbsent(member, k -> new ArrayList<>());
        if (mine.size() >= MAX_BOOKS) return "limit reached";
        for (BookItem i : items) {
            if (i.book.isbn().equals(isbn) && !i.loaned) {
                i.loaned = true;
                mine.add(new Loan(member, i, today.plusDays(LOAN_DAYS)));
                return "issued " + i.barcode + " due " + today.plusDays(LOAN_DAYS);
            }
        }
        return "no copy available";
    }

    int giveBack(String member, String barcode, LocalDate today) {
        Loan l = loans.get(member).stream().filter(x -> x.item().barcode.equals(barcode)).findFirst().orElseThrow();
        loans.get(member).remove(l);
        l.item().loaned = false;
        long late = Math.max(0, ChronoUnit.DAYS.between(l.due(), today));
        return (int) late * FINE_PER_DAY;
    }
}

public class Main {
    public static void main(String[] args) {
        Library lib = new Library();
        Book cc = new Book("978-0132350884", "Clean Code");
        lib.add(new BookItem("CC-1", cc));
        LocalDate d = LocalDate.of(2026, 12, 18);
        System.out.println(lib.borrow("asha", cc.isbn(), d));
        System.out.println(lib.borrow("ravi", cc.isbn(), d));
        System.out.println("fine " + lib.giveBack("asha", "CC-1", d.plusDays(17)));
        System.out.println(lib.borrow("ravi", cc.isbn(), d.plusDays(17)));
    }
}
```

**Expected output:**

```text
issued CC-1 due 2027-01-01
no copy available
fine 15
issued CC-1 due 2027-01-18
```

## Hands-on: more code and commands

### 1. Requirements

- Catalogue: books by title, author, subject, ISBN; multiple copies each.
- Members borrow up to N books for D days; renew once if no one reserved it.
- Return with fine for late days; block borrowing if fines exceed a limit.
- Reserve a title when no copy is free; notify when one comes back.
- Librarians add and remove copies, and see overdue lists.

### 2. Classes

```text
Book (isbn, title, authors, subject)     BookItem (barcode, book, rack, status AVAILABLE/LOANED/RESERVED/LOST)
Member (id, name, type STUDENT/FACULTY, limits)     Librarian
Loan (member, item, issuedOn, dueOn, returnedOn)   Fine (loan, amount, paid)
Reservation (member, book, createdAt, status)       Catalog (search indexes)
FinePolicy ← PerDayFine, CappedFine                 NotificationService
```

### 3. Reservations queue

```java
private final Map<String, Queue<String>> waiting = new HashMap<>();   // isbn → members

void reserve(String member, String isbn) { waiting.computeIfAbsent(isbn, k -> new ArrayDeque<>()).add(member); }

void onReturn(BookItem item) {
    Queue<String> q = waiting.get(item.book.isbn());
    if (q != null && !q.isEmpty()) {
        String next = q.poll();
        item.status = ItemStatus.RESERVED;                 // held for this member for 3 days
        notifications.send(next, item.book.title() + " is ready for pickup");
    }
}
```

### 4. Catalogue search

```java
Map<String, List<Book>> byAuthor = new HashMap<>(), bySubject = new HashMap<>();
List<Book> searchTitle(String q) {
    return books.stream().filter(b -> b.title().toLowerCase().contains(q.toLowerCase())).toList();
}
```

### 5. Patterns used

- **Strategy:** fine policy, member limits by type.
- **Observer:** reservation and overdue notifications.
- **Repository:** catalogue and loans.

## Real project use

College library systems (Koha), DVD and tool rentals, and corporate asset tracking (laptops issued to employees) all use the title vs copy split with loans and due dates.

## Common mistakes

- No distinction between a title and its copies.
- Forgetting member limits and unpaid fines before issuing.
- Fines computed from issue date instead of due date.
- Reserved copies given to whoever asks first at the desk.

## Interview corner

<details><summary>Why separate Book and BookItem?</summary>
A Book is the title and metadata, shared by all copies. A BookItem is one physical copy with its own barcode, location and status, so loans and losses apply to a specific copy.
</details>

<details><summary>How do you handle reservations?</summary>
Keep a FIFO queue of members per title. When a copy is returned and someone is waiting, mark it RESERVED for the first member for a limited pickup window and notify them.
</details>

<details><summary>How do you calculate fines?</summary>
Days between due date and return date (zero if on time) times the per-day rate, optionally capped, through a FinePolicy so rules can change.
</details>

## Quick revision

- **Book vs BookItem:** title vs physical copy.
- **Loan:** member, copy, due date; limits checked before issue.
- **Fine:** late days × rate, via policy.
- **Reservations:** FIFO queue per title, notify on return.
- **Patterns:** Strategy, Observer, Repository.
