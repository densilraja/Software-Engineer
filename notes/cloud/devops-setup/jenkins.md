# Jenkins LTS

> **Level:** Beginner · Install the Long Term Support release from the Jenkins apt repo.

## In one line

Install Java 21, add the Jenkins stable repo and key, `apt install jenkins`, then open port 8080 and unlock with the initial admin password.

## Real-life analogy

Hiring a site foreman: first they need to speak the language (Java), then they arrive (install) and you give them the master key once (initial password).

## Why it exists

Jenkins is still the most common CI server in companies and labs.

## How it works

```bash
sudo apt update
sudo apt install -y fontconfig openjdk-21-jre
sudo wget -O /etc/apt/keyrings/jenkins-keyring.asc https://pkg.jenkins.io/debian-stable/jenkins.io-2026.key
echo "deb [signed-by=/etc/apt/keyrings/jenkins-keyring.asc] https://pkg.jenkins.io/debian-stable binary/" \
  | sudo tee /etc/apt/sources.list.d/jenkins.list
sudo apt update
sudo apt install -y jenkins
sudo systemctl enable --now jenkins
sudo cat /var/lib/jenkins/secrets/initialAdminPassword
```

The key file name changes when Jenkins rotates its signing key, so copy the current line from the Jenkins Debian install page.

Then open `http://<ip>:8080`, paste the password, pick "Install suggested plugins" and create the admin user.

## Small example

```bash
systemctl status jenkins
sudo ss -tlpn | grep 8080
```

## Hands-on: more code and commands

```bash
sudo journalctl -u jenkins -f
sudo systemctl edit jenkins       # override, for example Environment="JENKINS_PORT=8090"
ls /var/lib/jenkins/jobs          # JENKINS_HOME
sudo apt install -y git maven docker-ce   # tools jobs usually need
```

## Real project use

Use a t3.medium, back up `/var/lib/jenkins`, and run builds on agents instead of the controller once you have more than a few jobs.

## Common mistakes

- Old Java: current Jenkins LTS needs Java 21 or newer.
- Stale key from an old blog post: apt says NO_PUBKEY.
- Port clash with Tomcat on 8080.

## Interview corner

<details><summary>Where does Jenkins keep its data?</summary>

In JENKINS_HOME, /var/lib/jenkins on Debian packages: jobs, builds, plugins, credentials (encrypted) and config XML. Backing up that folder backs up Jenkins.
</details>

## Quick revision

- Java 21, Jenkins stable repo, apt install jenkins.
- Port 8080, initialAdminPassword, suggested plugins.
- JENKINS_HOME = /var/lib/jenkins.
