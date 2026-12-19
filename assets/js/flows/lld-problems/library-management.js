FLOWS["lld-problems/library-management"] = {
  "title": "Borrowing, returning and fines",
  "nodes": [
    {
      "id": "member",
      "label": "Member",
      "sub": "max 5 books",
      "icon": "🧑‍🎓",
      "x": 100,
      "y": 250
    },
    {
      "id": "lib",
      "label": "LibraryService",
      "sub": "issue, return",
      "icon": "🏛️",
      "x": 360,
      "y": 250,
      "w": 160
    },
    {
      "id": "book",
      "label": "Book",
      "sub": "title, ISBN",
      "icon": "📕",
      "x": 640,
      "y": 90,
      "w": 130
    },
    {
      "id": "copy",
      "label": "BookItem #3",
      "sub": "a physical copy",
      "icon": "📗",
      "x": 640,
      "y": 250,
      "w": 160
    },
    {
      "id": "loan",
      "label": "Loan",
      "sub": "due in 14 days",
      "icon": "📅",
      "x": 640,
      "y": 420,
      "w": 150
    },
    {
      "id": "fine",
      "label": "Fine",
      "sub": "₹5 per day late",
      "icon": "💸",
      "x": 900,
      "y": 420,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Borrow and return late",
      "steps": [
        {
          "from": "member",
          "to": "lib",
          "label": "borrow 'Clean Code'",
          "note": "Member limit and unpaid fines are checked first."
        },
        {
          "from": "lib",
          "to": "book",
          "label": "find copies",
          "note": "A Book is the title; BookItems are physical copies with their own barcode."
        },
        {
          "from": "book",
          "to": "copy",
          "label": "copy #3 AVAILABLE",
          "kind": "ok",
          "note": "One available copy is picked and marked LOANED.",
          "vars": {
            "Copy_3": "LOANED"
          }
        },
        {
          "from": "lib",
          "to": "loan",
          "label": "due 1 Jan",
          "kind": "ok",
          "note": "A loan records member, copy and due date.",
          "vars": {
            "Due": "1 Jan"
          }
        },
        {
          "from": "member",
          "to": "lib",
          "label": "return 4 Jan",
          "note": "Returned three days late.",
          "vars": {
            "Returned": "4 Jan (3 days late)"
          }
        },
        {
          "from": "loan",
          "to": "fine",
          "label": "3 × ₹5 = ₹15",
          "kind": "warn",
          "note": "A fine is added. If someone reserved the book, they are notified it's ready.",
          "vars": {
            "Fine": "₹15"
          }
        }
      ]
    }
  ]
};
