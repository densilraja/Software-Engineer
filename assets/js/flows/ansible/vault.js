FLOWS["ansible/vault"] = {
  "title": "Encrypted in Git, decrypted in memory at run time",
  "nodes": [
    {
      "id": "dev",
      "label": "Engineer",
      "sub": "ansible-vault edit",
      "icon": "👩‍💻",
      "x": 120,
      "y": 120
    },
    {
      "id": "git",
      "label": "Git repo",
      "sub": "$ANSIBLE_VAULT;1.1;AES256",
      "icon": "🗃️",
      "w": 220,
      "x": 440,
      "y": 120
    },
    {
      "id": "ci",
      "label": "CI runner",
      "sub": "ansible-playbook",
      "icon": "⚙️",
      "x": 440,
      "y": 330
    },
    {
      "id": "pw",
      "label": "Vault password",
      "sub": "CI secret",
      "icon": "🔑",
      "x": 120,
      "y": 330
    },
    {
      "id": "sm",
      "label": "Secrets Manager",
      "sub": "lookup()",
      "icon": "🏦",
      "x": 120,
      "y": 470,
      "w": 160
    },
    {
      "id": "host",
      "label": "db host",
      "sub": "config with password",
      "icon": "🗄️",
      "x": 820,
      "y": 330
    }
  ],
  "scenarios": [
    {
      "name": "Vault",
      "steps": [
        {
          "from": "dev",
          "to": "git",
          "label": "commit encrypted vault.yml",
          "note": "Only ciphertext ever reaches Git.",
          "code": "ansible-vault edit group_vars/prod/vault.yml",
          "vars": {
            "In_git": "ciphertext only"
          }
        },
        {
          "from": "git",
          "to": "ci",
          "label": "checkout",
          "note": "Checkout"
        },
        {
          "from": "pw",
          "to": "ci",
          "label": "--vault-password-file",
          "note": "The password comes from a CI secret, never from the repo."
        },
        {
          "from": "ci",
          "to": "host",
          "label": "decrypted in memory, no_log",
          "kind": "ok",
          "note": "Values are used in templates; no_log keeps them out of logs.",
          "vars": {
            "On_disk": "never plain text"
          }
        }
      ]
    },
    {
      "name": "Lookup instead",
      "steps": [
        {
          "from": "ci",
          "to": "sm",
          "label": "lookup aws_secret prod/orders/db",
          "note": "Alternatively, fetch secrets at run time and store nothing in Git."
        },
        {
          "from": "sm",
          "to": "ci",
          "label": "secret value",
          "note": "Secret value"
        },
        {
          "from": "ci",
          "to": "host",
          "label": "render config",
          "kind": "ok",
          "note": "Rotation happens in the secret manager only.",
          "vars": {
            "Rotation": "in secret manager"
          }
        }
      ]
    }
  ]
};
