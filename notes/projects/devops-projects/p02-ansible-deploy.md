# Project 2: Jenkins Builds, Ansible Deploys

> **Level:** Beginner · Same pipeline as project 1, but Ansible copies the WAR to one or many Tomcat servers.

## In one line

Jenkins builds the WAR and sends it to an Ansible control node, which runs a playbook that copies the WAR into Tomcat's webapps on every host in the `tomcat` group.

## Real-life analogy

The kitchen hands the bread to a delivery manager, who drops it at every branch at once instead of the chef walking to each shop.

## Why it exists

The deploy plugin talks to one Tomcat at a time. Ansible deploys to any number of servers, the same way, every time.

## How it works

Servers: jenkins, ansible (t3.micro), one or more tomcat.

1. On the ansible node: install Ansible, create an `ansadmin` user with passwordless sudo, generate an SSH key and copy it to every Tomcat host.
2. Inventory `/opt/ansible/hosts`: `[tomcat]` with the private IPs.
3. In Jenkins install "Publish Over SSH"; under System add the ansible server with user ansadmin and its key.
4. Job: build with Maven, then "Send build artifacts over SSH": source `target/*.war`, remove prefix `target`, remote dir `/opt/ansible`, exec command `ansible-playbook -i /opt/ansible/hosts /opt/ansible/deploy.yml`.

```yaml
# /opt/ansible/deploy.yml
- hosts: tomcat
  become: true
  tasks:
    - name: Deploy WAR
      copy:
        src: /opt/ansible/app.war
        dest: /opt/tomcat/webapps/app.war
        owner: tomcat
        group: tomcat
```

## Small example

```bash
# on the ansible node, test first
ansible -i /opt/ansible/hosts tomcat -m ping
ansible-playbook -i /opt/ansible/hosts /opt/ansible/deploy.yml --check
```

## Hands-on: more code and commands

```bash
sudo useradd -m -s /bin/bash ansadmin
echo 'ansadmin ALL=(ALL) NOPASSWD:ALL' | sudo tee /etc/sudoers.d/ansadmin
sudo -iu ansadmin ssh-keygen -t ed25519 -N '' -f ~/.ssh/id_ed25519
```

Pipeline version of the hand off: `sshagent(['ansible-key']) { sh 'scp target/app.war ansadmin@10.0.1.30:/opt/ansible/ && ssh ansadmin@10.0.1.30 ansible-playbook -i /opt/ansible/hosts /opt/ansible/deploy.yml' }`.

## Real project use

Add a second Tomcat to the inventory and the same job now deploys to both. That is the point.

## Common mistakes

- Host key prompts hanging the job: pre-populate known_hosts.
- Wrong remote directory in Publish Over SSH, so the playbook copies an old WAR.

## Interview corner

<details><summary>Why add Ansible when the Jenkins plugin already deploys?</summary>

Ansible scales to many servers, is idempotent, keeps deploy logic in versioned playbooks, and can also configure the servers, not only copy files.
</details>

## Quick revision

- Jenkins builds, ships WAR over SSH to the ansible node.
- Playbook copies to every host in [tomcat].
- Test with ping and --check first.
