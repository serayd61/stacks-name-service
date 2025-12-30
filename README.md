# Stacks Name Service (SNS)

A decentralized naming system for Stacks blockchain. Register human-readable .stx domains that resolve to Stacks addresses.

## Overview

SNS allows users to register and manage human-readable names on the Stacks blockchain. Instead of sharing long addresses like `SP2PEBKJ2W1ZDDF2QQ6Y4FXKZEDPT9J9R2NKD9WJB`, users can simply share `alice.stx`.

## Features

- **Name Registration**: Register unique .stx domain names
- **Dynamic Pricing**: Shorter names cost more (1-char: 100K STX, 5+ chars: 10 STX)
- **Annual Renewal**: Names expire after ~1 year (52,560 blocks)
- **Name Transfer**: Transfer ownership to another address
- **Resolver System**: Point names to any address
- **Records Storage**: Store additional data (IPFS hash, website, etc.)
- **Primary Name**: Set a primary name for reverse lookups
- **Reverse Lookup**: Find the primary name for any address

## Pricing Structure

| Name Length | Price (STX) | Example |
|-------------|-------------|---------|
| 1 character | 100,000 | a.stx |
| 2 characters | 10,000 | ab.stx |
| 3 characters | 1,000 | abc.stx |
| 4 characters | 100 | abcd.stx |
| 5+ characters | 10 | alice.stx |

## Smart Contract Functions

### Registration
```clarity
(register (name (string-ascii 64))) ;; Register a new name
(renew (name (string-ascii 64)))    ;; Renew an existing name
```

### Management
```clarity
(transfer (name) (new-owner))       ;; Transfer name to new owner
(set-resolver (name) (resolver))    ;; Set resolver address
(set-records (name) (records))      ;; Set additional records
(set-primary-name (name))           ;; Set as primary name
```

### Read-Only
```clarity
(get-name-info (name))     ;; Get full name information
(get-owner (name))         ;; Get name owner
(get-resolver (name))      ;; Get resolver address
(is-available (name))      ;; Check if name is available
(get-primary-name (owner)) ;; Get primary name for address
(get-price (name))         ;; Get registration price
(is-expired (name))        ;; Check if name is expired
```

## Usage Examples

### Register a Name
```clarity
;; Register "alice.stx" for 10 STX
(contract-call? .name-registry register "alice")
```

### Transfer a Name
```clarity
;; Transfer "alice.stx" to Bob
(contract-call? .name-registry transfer "alice" 'SP1234...)
```

### Set Records
```clarity
;; Set IPFS hash for website
(contract-call? .name-registry set-records "alice" u"ipfs://Qm...")
```

### Lookup
```clarity
;; Find owner of "alice.stx"
(contract-call? .name-registry get-owner "alice")

;; Find primary name for an address
(contract-call? .name-registry get-primary-name 'SP1234...)
```

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                  Name Registry Contract                  │
├─────────────────────────────────────────────────────────┤
│  Names Map                                               │
│  ├── name -> owner                                       │
│  ├── name -> resolver                                    │
│  ├── name -> expiry                                      │
│  └── name -> records                                     │
├─────────────────────────────────────────────────────────┤
│  Reverse Lookup                                          │
│  └── principal -> primary name                           │
├─────────────────────────────────────────────────────────┤
│  Functions                                               │
│  ├── register / renew                                    │
│  ├── transfer                                            │
│  ├── set-resolver / set-records                          │
│  └── lookup functions                                    │
└─────────────────────────────────────────────────────────┘
```

## Installation

```bash
git clone https://github.com/serayd61/stacks-name-service.git
cd stacks-name-service

# Run tests with Clarinet
clarinet test

# Check contract
clarinet check
```

## Security

- Names can only be transferred by their owner
- Expired names can be re-registered by anyone
- Payment is required for registration and renewal
- All funds go to a transparent treasury address

## Future Improvements

- [ ] Subdomain support (sub.alice.stx)
- [ ] Grace period for renewals
- [ ] Auction system for premium names
- [ ] ENS-style controller/registrar separation
- [ ] Multi-chain resolution

## License

MIT License

## Contributing

Contributions welcome! Please open an issue or PR.

## Related Projects

- [ENS (Ethereum Name Service)](https://ens.domains/)
- [BNS (Bitcoin Name System)](https://docs.stacks.co/build-apps/references/bns)



---
## Stacks Name Service
- ✅ Register .stx names
- ✅ Name resolution
- ✅ Transfer ownership
