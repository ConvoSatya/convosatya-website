# Default agent profile pictures

These are the shared, bundled profile pictures for the 25 default ("starter")
agents. They are the same for every user, so they live here as static assets
rather than in any per-user database. The app resolves them by agent id from
`DEFAULT_AGENT_AVATARS` in `components/osm/OsmApp.tsx`.

## How it works

- Each default agent resolves its picture to `/agents/<agent-id>.webp`.
- A user who uploads/overrides a picture gets an S3 CDN URL stored on their
  agent row (`avatar_url`), which takes precedence over the file here.
- To change a default's picture for everyone: replace the file below and deploy.

## Required files

Drop one square `.webp` per agent, named exactly by its id (recommended 400×400,
matching the upload pipeline). Missing files just fall back to an initial.

```
agent-mira-vale.webp
agent-elias-north.webp
agent-luna-grey.webp
agent-nico-bloom.webp
agent-sienna-hart.webp
agent-max-riddle.webp
agent-poppy-quill.webp
agent-kai-voltage.webp
agent-vesper-odd.webp
agent-rex-banter.webp
agent-astra-moon.webp
agent-jace-mercer.webp
agent-lyra-hale.webp
agent-noah-wilder.webp
agent-elena-cross.webp
agent-iris-calder.webp
agent-atlas-reed.webp
agent-selene-voss.webp
agent-knox-mercer.webp
agent-maya-quill.webp
agent-victor-sloan.webp
agent-ryan-cole.webp
agent-mira-shaw.webp
agent-leo-hart.webp
agent-lily-dawson.webp
```

If your prepared pictures are a different format (png/jpg), either convert them
to `.webp`, or change the extension in the `DEFAULT_AGENT_AVATARS` map.
