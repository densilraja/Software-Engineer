# Virtual Machines and Scale Sets

> **Level:** Beginner · Azure's EC2: pick an image and size, attach disks, and scale with VM Scale Sets.

## In one line

An Azure VM is a server you manage; a VM Scale Set (VMSS) is a group of identical VMs that grow and shrink with load behind a load balancer.

## Real-life analogy

A VM is renting one flat. A scale set is renting a block of identical flats where the landlord adds or removes flats as people arrive.

## Why it exists

Lift and shift apps, custom software, or anything that needs full OS control.

## How it works

- **Sizes**: B series (burstable, cheap labs), D (general), E (memory), F (compute).
- **Images**: marketplace (Ubuntu2404, Win2022Datacenter) or your own from Azure Compute Gallery.
- **Disks**: OS disk plus data disks (Standard HDD, Standard SSD, Premium SSD).
- **Networking**: each VM has a NIC in a subnet, optionally a public IP, and an NSG.
- **Availability**: availability zones or availability sets; VMSS for auto scaling.
- **cloud-init / custom data**: a script that runs on first boot (like EC2 user data).

## Small example

```bash
az vm create -g rg-demo -n web1 --image Ubuntu2404 --size Standard_B2s \
  --admin-username azureuser --generate-ssh-keys --custom-data cloud-init.yaml
az vm open-port -g rg-demo -n web1 --port 80
ssh azureuser@$(az vm show -d -g rg-demo -n web1 --query publicIps -o tsv)
```

## Hands-on: more code and commands

```bash
az vm list-sizes -l centralindia -o table | head
az vm stop -g rg-demo -n web1          # still billed for compute
az vm deallocate -g rg-demo -n web1    # compute billing stops
az vm start -g rg-demo -n web1
az vmss create -g rg-demo -n web-ss --image Ubuntu2404 --instance-count 2 --upgrade-policy-mode automatic --generate-ssh-keys
az vmss scale -g rg-demo -n web-ss --new-capacity 4
```

## Real project use

VMSS with an autoscale rule on CPU, behind an Azure Load Balancer or Application Gateway, image built with Packer.

## Common mistakes

- Stopping from inside the OS and still paying: use deallocate.
- Opening SSH 22 to the internet: use Azure Bastion or your IP only.

## Interview corner

<details><summary>Stop vs deallocate?</summary>

Stop from inside the OS keeps the hardware reserved and you keep paying for compute. Deallocate releases it and compute billing stops, though disks still cost money.
</details>

## Quick revision

- VM = IaaS server, VMSS = auto scaling group.
- B for labs, deallocate to save money.
- custom-data = user data.
