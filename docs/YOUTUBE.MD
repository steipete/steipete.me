# Video and post embeds

Use an 11-character YouTube ID or an HTTPS watch, short, embed or Shorts URL.

```text
{% youtube dQw4w9WgXcQ %}
{% youtube https://www.youtube.com/watch?v=dQw4w9WgXcQ %}
{% youtube https://youtu.be/dQw4w9WgXcQ %}
```

The Markdown build renders a responsive iframe and preserves surrounding prose and formatting. Shortcodes in inline code and fenced blocks stay literal. Playback requires browser access to YouTube.

For an X or Twitter post, use its HTTPS status URL.

```text
{% twitter https://twitter.com/steipete/status/1134003594804547584 %}
```

The build emits a link that Twitter widgets enhance in the browser. Existing `<TwitterEmbed id="..." />` tags use the same fallback.
