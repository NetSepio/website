# NetSepio

Source for [netsepio.com](https://netsepio.com), the home of NetSepio.

**Sovereignty is not a feature. It is the foundation.**

- **Mission:** NetSepio exists to return agency to the people who use the network.
- **Vision:** An internet where privacy is the default, security can be verified, and every person stays sovereign over their connection and data.

Everything NetSepio builds rests on three commitments: **sovereignty**, **security** and **privacy**.

## Products

### Erebrus: private connectivity, post-quantum ready

Erebrus is a privacy toolkit on a community-run node network. It has four tools:

- **VPN:** connect through nodes you choose or run yourself.
- **Firewall:** block threats and trackers before they load.
- **Drop:** share files directly, without a cloud.
- **Private AI:** run AI on hardware you trust.

The Erebrus app for Android and iPhone protects each VPN tunnel key with post-quantum encryption (ML-KEM-768 + X25519), on nodes marked PQ-capable. Traffic recorded today can't be decrypted later.

- Learn more: [netsepio.com/erebrus](https://netsepio.com/erebrus) · [erebrus.io](https://erebrus.io/)
- Get the app: [Google Play](https://play.google.com/store/apps/details?id=com.erebrus.vpn) · [iPhone (TestFlight)](https://testflight.apple.com/join/URzZf6JH)
- Docs: [docs.netsepio.com/erebrus](https://docs.netsepio.com/erebrus/)
- Source: [github.com/NetSepio/erebrus](https://github.com/NetSepio/erebrus)

### Sotreus: protect the self, perceive the world

Sotreus is a private instrument for the space around you. It's an Android app, with a pocket Edge companion, that:

- shows what nearby electronics are broadcasting;
- remembers what you have encountered before;
- adds airspace and orbital context.

It answers five questions: what is here, what is familiar, what changed, what you have seen before, and what is around or above you.

- Learn more: [netsepio.com/sotreus](https://netsepio.com/sotreus) · [sotreus.com](https://sotreus.com/)
- Get the app: [Download for Android](https://sotreus.com/#download)
- Source: [github.com/NetSepio/sotreus](https://github.com/NetSepio/sotreus)

## Documentation

Guides for every product live at [docs.netsepio.com](https://docs.netsepio.com/latest).

## Community

- Newsletter: [netsepio.substack.com](https://netsepio.substack.com/)
- Discord: [discordapp.com/invite/5uaFhNpRF6](https://discordapp.com/invite/5uaFhNpRF6)
- Telegram: [t.me/NetSepio](https://t.me/NetSepio)
- X: [@netsepio](https://x.com/netsepio)
- LinkedIn: [NetSepio](https://www.linkedin.com/company/netsepio/)

## Contributing

Found a typo, a broken link or something that reads wrong? Please [open an issue](https://github.com/NetSepio/website/issues) or send a pull request.

To preview the site on your machine, you need Node.js and [pnpm](https://pnpm.io/) 10 or later:

```bash
pnpm install
pnpm dev     # opens at http://localhost:3000
pnpm test    # runs the test suite
```
