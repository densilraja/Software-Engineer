# Maven from the Tarball

> **Level:** Beginner · When you need a specific Maven version instead of the apt one.

## In one line

Download the Maven binary tarball into /opt, link it, and set `MAVEN_HOME` and `PATH` in `/etc/profile.d`.

## Real-life analogy

Buying the exact model of a tool you need instead of whatever the hardware store has in stock.

## Why it exists

`apt install maven` works but may lag behind. Builds often need a known version on every agent.

## How it works

```bash
sudo apt install -y openjdk-21-jdk
VER=3.9.XX     # check maven.apache.org for the latest 3.9.x
cd /tmp
wget https://archive.apache.org/dist/maven/maven-3/$VER/binaries/apache-maven-$VER-bin.tar.gz
sudo tar xzf apache-maven-$VER-bin.tar.gz -C /opt
sudo ln -sfn /opt/apache-maven-$VER /opt/maven
sudo tee /etc/profile.d/maven.sh <<'EOF2'
export JAVA_HOME=/usr/lib/jvm/java-21-openjdk-amd64
export MAVEN_HOME=/opt/maven
export PATH=$MAVEN_HOME/bin:$PATH
EOF2
source /etc/profile.d/maven.sh
mvn -v
```

The symlink means upgrading is: unpack new version, repoint `/opt/maven`.

## Small example

```bash
mvn archetype:generate -DgroupId=com.example -DartifactId=demo -DarchetypeArtifactId=maven-archetype-quickstart -DinteractiveMode=false
cd demo && mvn package
```

## Hands-on: more code and commands

```bash
apt install -y maven && mvn -v       # the quick alternative
ls ~/.m2/repository | head           # local cache
```

In Jenkins: Manage Jenkins, Tools, Maven installations, either point at /opt/maven or let Jenkins install a version automatically.

## Real project use

Better still, commit the Maven wrapper (`./mvnw`) so every machine uses the project's version.

## Common mistakes

- PATH set only in your own shell, so Jenkins (a different user) does not see it.
- JAVA_HOME pointing to a JRE path that does not exist.

## Interview corner

<details><summary>Why use the Maven wrapper?</summary>

`mvnw` downloads and uses the exact Maven version pinned in the repo, so builds behave the same on laptops and CI without installing Maven.
</details>

## Quick revision

- tarball to /opt, symlink /opt/maven, profile.d for PATH.
- mvn -v to check.
- Prefer ./mvnw in projects.
