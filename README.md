# Amer Karim — Sheet Metal Bend Allowance (ثني الصاج وبدل الثنية)

An Arabic sheet-metal page: the bend allowance and bend deduction of a press-brake bend, the flat length to cut before bending, and the K factor recovered from a part you have already measured. Cutting Speed and Feed covers the lathe and Threads and Tapping covers threads; bending flat sheet was the gap.

Live page: https://amerkarim8.github.io/Amer-Karim-Sheet-Metal-Bend-Allowance/

## What it does

**Card 1 — bend allowance and deduction.** The metal stretches around a neutral axis that sits inside the thickness, a fraction K of the way through:

    neutral radius = r + K t        BA = θ (in radians) × (r + K t)
    setback = (r + t) tan(θ / 2)        bend deduction BD = 2 × setback − BA

The page reports the bend allowance, the bend deduction, the setback and the neutral radius. The default 2 mm sheet, 3 mm inside radius, 90° and K = 0.33 gives a neutral radius of 3.66 mm, 5.749 mm of allowance, 5 mm of setback and 4.251 mm of deduction.

**Card 2 — the flat length.** For legs A and B measured to the outside of the bend,

    flat length = A + B − BD

The page reports the flat length with the allowance and the deduction beside it. The default 50 mm and 30 mm legs give 75.749 mm to cut.

**Card 3 — the K factor from a measured part.** Rearranged, with a part already bent and its flat length known,

    BA = 2 × setback − (A + B − flat)        K = (BA / θ − r) / t

The page reports the K factor, the neutral radius and the allowance that explains the measurement. The default round trip returns 0.329995 rather than exactly 0.33, because the default measured flat length is given to four decimal places: the page reports the measurement you typed, not the number it would like. This is the useful direction in a real shop: the table value of K is only a starting point, and each machine and material differs a little.

## Refusals (all in Arabic)

- A thickness, a leg or a measured flat length of zero or less, in any card.
- A negative inside radius.
- A bend angle of zero or more than 180° in the allowance card, and of 180° or more in the flat and K cards, where the setback would be infinite and the flat length meaningless.
- A K factor outside 0 to 0.5.
- A measured flat length that implies a K factor outside 0 to 0.5, so the page says the measurement does not agree with the dimensions instead of returning a nonsense number.
- Anything that is not a number.

## Limits

- The legs are measured to the outside of the bend, which is the usual press-brake convention. Inside dimensions would need a different subtraction.
- One bend only. A part with several bends needs each one worked out and added, and the page does not chain them.
- K is an input, not looked up: 0.33 is a common starting value for cold-rolled steel, but the page does not carry a table of materials, and springback, tool radius and grain direction are not modelled.
- A full 180° hem is allowed in the allowance card but refused in the flat and K cards, because the setback goes to infinity there.
- No bend relief, no minimum flange length, no tonnage and no tooling check: the page gives lengths, not whether the bend can be made.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.