# Quantum Markets

An interactive 3D explorer of the one electron in a hydrogen atom.

- **Unobserved** shows the wavefunction as a cloud. Brightness is the chance of finding the electron there. Colour is phase.
- **Observed** runs measurements. Each one uses a fresh atom and returns a single position. The cloud only shows up in the tally.

Live at https://quantum.shenconsultancy.com

## Run it locally

The whole app is `index.html`, plus its icons. Serve the folder with any static server and open it:

```
npx serve .
```

It needs an internet connection the first time, because three.js loads from the jsDelivr CDN (pinned to 0.188.0).

## What you can do

- Pick any hydrogen state up to n = 6 with the n, l, m steppers.
- Mix in a second state and watch the density move. Each part turns at its own rate, set by its energy.
- Switch between circulating orbitals (definite m, phase winds around the z axis) and standing ones (the chemistry shapes).
- Slice the cloud open to see the nodes inside.
- Measure one atom, a hundred, a thousand, or keep going. The bars in the readout converge on the predicted curve.
- Share a state: the address bar always holds a link to the current one.

## What is exact, what is idealised, and what is only drawn

**Exact.** The states are the textbook solutions for hydrogen: `R_nl(r) · Y_lm(θ, φ)` in atomic units, with the
associated Laguerre and Legendre polynomials written out in full. Time evolution multiplies each state by
`exp(−iEt)` with `E = −1/(2n²)` hartree. Measured positions are drawn from `|ψ|²` itself: each coordinate of a
single state by inverse CDF, and mixtures by rejection against the two parts.

**Idealised.** This is the non-relativistic atom with a fixed nucleus and no spin. A measurement here is a perfect
position measurement, and every grain is a new atom prepared the same way, because measuring an atom destroys the
state it was in.

**Only drawn.** Brightness uses a saturating tone curve so that faint and dense regions are both visible. It shows
where the density is high; it is not a linear scale. Where opposite phases overlap along your line of sight the
colour fades toward white.

## Self-test

The page checks itself on every load and shows the result at the bottom right. There are 14 checks:

- 13 compare the physics with results known exactly (normalisation, average distance, textbook formulas with signs,
  node counts, orthogonality, sampling statistics, the Lyman-alpha line).
- 1 compares what the graphics card draws with the same sums on the processor at 32 points.

The 13 physics checks also run without a browser:

```
node scripts/selftest.mjs
```

## Renaming it

The name appears in three places, all in `index.html`: the `APP_NAME` constant, the `<title>`, and the `<meta>` tags
at the top.

## Layout of index.html

| Part | What it holds |
|---|---|
| `<script id="physics">` | Wavefunctions, sampling, and the self-test. No DOM or WebGL, so it also runs in Node. |
| `<script type="module">` | Rendering (three.js, one ray-marched pass for the cloud), controls, and the readout. |
