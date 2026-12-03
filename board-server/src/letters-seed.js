// Seed letters: insert the starting advocacy letters once (idempotent by `ref`),
// so the board has them to revise and send from the portal.
import { getLetterByRef, addLetter } from './db.js';

const CCGA_CLIP = `COLORADO CORN GROWERS ASSOCIATION
cologrowers.com · office@cologrowers.com

December 3, 2026

S. Clifton Parks
President & CEO, AgriLogic Consulting, LLC
6244 FM 50
Bryan, TX 77807

Dear Mr. Parks,

The Colorado Corn Growers Association exists to make sure our growers have the risk-management tools to get through the hard years and keep farming. Crop insurance is at the center of that, which is why we were glad to see Crop and Livestock Income Protection (CLIP) added to the federal crop insurance program — and glad to have supported it from the start.

CLIP fits how our members actually farm. Most of them raise a mix — corn, winter wheat, grain sorghum, and cattle — and an umbrella revenue product that works across the whole rotation is exactly the kind of coverage that makes a diversified operation more resilient. But as it stands for 2026, CLIP leaves out the crop that anchors those rotations: winter wheat is not eligible, and neither are other fall- and winter-seeded crops.

That gap matters here. Colorado producers plant roughly 2 million acres of winter wheat a year (USDA National Agricultural Statistics Service), most of it dryland and most of it rotated with the very spring crops CLIP already covers. On the eastern plains — Logan, Phillips, Sedgwick, Washington, Yuma, Kit Carson, and the counties around them — winter wheat is often the single largest block of insured acres on a farm. This year made the case plainly: in a drought that cut growers to a fraction of their proven yields, the members who carried CLIP saw it work as intended — a whole-farm guarantee that paid on top of their Revenue Protection when it was needed most, and a net benefit to their operations. But their winter wheat, which failed right alongside the rest, sat outside that umbrella. Had wheat been eligible, their revenue guarantee would have been considerably higher and would have reflected the farm as it is actually run.

For those reasons, the Colorado Corn Growers Association strongly supports the prompt implementation of the latest CLIP updates — adding winter wheat and other fall- and winter-seeded RP crops, along with the Enhanced option — just as we supported CLIP's original development. An enhanced CLIP that covers the whole rotation is squarely in our growers' interest and in the best interest of the industry.

Please let us know what we can do to help move it forward. We are glad to provide Colorado data and producer input whenever it is useful.

Thank you,


Jeff Self
President, Colorado Corn Growers Association`;

const FARMER_CLIP = `Kyle McConnell
M77 AG LLC
Logan / Phillips / Sedgwick Counties, Colorado
[email · phone]

December 3, 2026

S. Clifton Parks
President & CEO, AgriLogic Consulting, LLC
6244 FM 50
Bryan, TX 77807

Dear Mr. Parks,

My family has farmed northeastern Colorado for generations, and after enough hard years I have learned not to farm without good crop insurance. With the cost of seed, equipment, and inputs where they are today, one bad year without a safety net can take the whole operation down.

I signed up for CLIP for the 2026 crop year, and I am glad I did. This was a brutal drought — our harvest came in around a fifth of our proven yields. CLIP did exactly what it is supposed to do: it was a real, net benefit to our operation, stacked on top of my Revenue Protection when I needed it most. I am sold on the concept.

It also showed me the gap. Winter wheat is a big part of how we farm, and it failed right along with everything else this year — but it could not be in CLIP, because fall-seeded crops are not eligible for 2026. My wheat was covered only by its own RP policy, outside the whole-farm umbrella. If I could have put my winter wheat into CLIP, my revenue guarantee would have been much higher, and the coverage would have matched the farm the way I actually run it. For CLIP to be true umbrella coverage for an operation like mine, every RP crop — including fall-planted ones — needs to be eligible. I also like the Enhanced option for the added certainty it brings.

Please keep me posted on your progress, and thank you for the work you are putting into this.

Respectfully,


Kyle McConnell
M77 AG LLC
Logan / Phillips / Sedgwick Counties, Colorado`;

const SEEDS = [
  {
    ref: 'clip-ccga',
    title: 'CLIP support — CCGA (to AgriLogic)',
    recipient: 'S. Clifton Parks, AgriLogic Consulting — for the RMA / FCIC submission',
    recipientEmail: '',
    subject: 'CCGA support — add winter wheat and fall crops to CLIP',
    body: CCGA_CLIP,
  },
  {
    ref: 'clip-farmer',
    title: 'CLIP support — M77 AG / Kyle McConnell (to AgriLogic)',
    recipient: 'S. Clifton Parks, AgriLogic Consulting — for the RMA / FCIC submission',
    recipientEmail: '',
    subject: 'Producer support — add winter wheat and fall crops to CLIP',
    body: FARMER_CLIP,
  },
];

export function seedLetters(db) {
  let n = 0;
  for (const s of SEEDS) {
    if (getLetterByRef(db, s.ref)) continue; // already seeded; don't clobber board edits
    addLetter(db, s);
    n++;
  }
  if (n) console.log(`[letters] seeded ${n} starter letter(s)`);
}
