Add project images, PDFs, and other media under predictable folders here, for example:

- `public/assets/projects/autonomous-self-driving-race-car-development/`
- `public/assets/projects/radio-frequency-microstrip-circuit-design/`

Then reference those files inside the matching MDX page with components like:

```mdx
<ImageCarousel
  items={[
    {
      src: '/assets/projects/example-project/photo-1.jpg',
      alt: 'Describe the photo',
      caption: 'Optional caption'
    }
  ]}
/>

<PdfEmbed
  src="/assets/projects/example-project/design-review.pdf"
  title="Design review deck"
/>
```

