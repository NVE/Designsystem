---
layout: component
outline: [2, 3]
---

<CodeExamplePreview>

```html
<nve-level-indicator value="3" label="Snøskred kan bli store nok til å begrave en bil"></nve-level-indicator>
```

</CodeExamplePreview>

## Eksempler

### Skala

Bruk `scale` for bestemme hvor mange segmenter vi skal ha. Verdien 5 er standard.

<CodeExamplePreview>

```html
<nve-level-indicator scale="2"></nve-level-indicator> <nve-level-indicator></nve-level-indicator>
```

</CodeExamplePreview>

`scale` må være heltall over 0 for å bli tatt hensyn til. Andre verdier gir standard-verdien i stedet.

<CodeExamplePreview>

```html
<!-- Alle disse verdiene blir ignorert og gir derfor scale="5" -->
<nve-level-indicator scale="0"></nve-level-indicator>
<nve-level-indicator scale="3.14"></nve-level-indicator>
<nve-level-indicator scale="-1"></nve-level-indicator>
<nve-level-indicator scale=""></nve-level-indicator>
<nve-level-indicator scale="funker ikke"></nve-level-indicator>
```

</CodeExamplePreview>

Det er ingen øvre begrensning, men komponenten brekker ikke over flere linjer om den tar for mye plass.

<CodeExamplePreview>

```html
<nve-level-indicator scale="50"></nve-level-indicator>
```

</CodeExamplePreview>

### Nivå

Bruk `value` for å sette nivå. Verdien 0 er standard.

<CodeExamplePreview>

```html
<nve-level-indicator></nve-level-indicator>
<nve-level-indicator value="1"></nve-level-indicator>
<nve-level-indicator value="2"></nve-level-indicator>
```

</CodeExamplePreview>

`value` må være heltall over eller lik 0 og ikke høyere enn `scale` for å bli tatt hensyn til. Andre verdier gir standard-verdien i stedet.

<CodeExamplePreview>

```html
<nve-level-indicator value="3.14"></nve-level-indicator>
<nve-level-indicator value="-1"></nve-level-indicator>
<nve-level-indicator value=""></nve-level-indicator>
<nve-level-indicator value="fullt"></nve-level-indicator>
<nve-level-indicator value="6"></nve-level-indicator>
```

</CodeExamplePreview>

### Tekst

Bruk `label` for å vise en tekst under skalaen.

<CodeExamplePreview>

```html
<nve-level-indicator label="Ingenting"></nve-level-indicator>
```

</CodeExamplePreview>

### Universell utforming

`aria-label` viser enten innholdet i `label` eller "verdi av skala" (f.eks. "3 av 5"), om vi ikke har `label`.
Du kan også sette din egen `aria-label`

<CodeExamplePreview>

```html
<nve-level-indicator value="2"></nve-level-indicator>
<nve-level-indicator label="Ingenting"></nve-level-indicator>
<nve-level-indicator value="4" label="Ganske mye"></nve-level-indicator>
<nve-level-indicator aria-label="Nada" label="Egen aria-label"></nve-level-indicator>
```

</CodeExamplePreview>

### Språk

Bruk `lang` for å angi språk for standard `aria-label`. Kun norsk og engelsk støttes, og norsk er standard. Sett `lang` til noe som starter på 'en' for å få engelsk språk.
<CodeExamplePreview>

```html
<nve-level-indicator></nve-level-indicator>
Norsk, gir aria-label "0 av 5"

<nve-level-indicator lang="en"></nve-level-indicator>
Engelsk, gir aria-label "0 of 5"

<nve-level-indicator lang="en-GB"></nve-level-indicator>
Også engelsk
```

</CodeExamplePreview>

### Farge

Bruk css-property `--segment-fill-color` for å velge en annen fyllfarge enn rød.
<CodeExamplePreview>

```html
<nve-level-indicator value="4" style="--segment-fill-color: blue;"></nve-level-indicator>
<nve-level-indicator value="4"></nve-level-indicator>
```

</CodeExamplePreview>
