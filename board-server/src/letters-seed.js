// Seed letters: insert the starting advocacy letters once (idempotent by `ref`),
// so the board has them to revise and send from the portal.
import { getLetterByRef, addLetter } from './db.js';

const CCGA_CLIP = `COLORADO CORN GROWERS ASSOCIATION
cologrowers.com · office@cologrowers.com

[Date]

Federal Crop Insurance Corporation
Board of Directors
c/o USDA Risk Management Agency
1400 Independence Avenue, SW
Washington, DC 20250

Re: Support for expanding Crop and Livestock Income Protection (CLIP) to include fall-seeded (fall and winter type) crops

Dear Members of the Board:

On behalf of the Colorado Corn Growers Association — a volunteer, grower-run organization that advocates for Colorado's corn producers — we write in strong support of AgriLogic Consulting's submission to expand the Crop and Livestock Income Protection (CLIP) plan to include fall-seeded crops, winter wheat foremost among them, alongside the spring crops the plan covers today.

We commend the Board for approving CLIP under section 508(h) of the Federal Crop Insurance Act and making it available beginning with the 2026 crop year in thirteen states, including Colorado. CLIP's design — a whole-farm revenue umbrella across the commodities a producer insures under two or more Revenue Protection policies — is exactly the kind of tool diversified operations need. It rewards the very crop diversity that makes a farm more resilient, and it does so by building on policies producers already carry.

But as written, CLIP leaves out the crop that anchors our rotations. The plan is available only for spring types — crops with a spring sales closing date — and expressly excludes fall and winter types. In Colorado, that exclusion means winter wheat, the backbone fall-seeded crop of our eastern plains and the natural rotation partner to corn, grain sorghum, and sunflower, cannot be brought under the CLIP umbrella.

The practical result undercuts the product's own purpose. A dryland producer who rotates winter wheat with spring crops can insure the spring half of that rotation under CLIP but not the wheat half — so a plan built to stabilize whole-farm revenue protects only part of the farm, and leaves out a large share of the acres and revenue for exactly the diversified operations it should serve best.

Where and when this would benefit Colorado. Colorado's dryland plains run on rotations built around winter wheat. Producers here plant roughly 2 million acres of winter wheat a year (USDA National Agricultural Statistics Service), the large majority of it dryland and in rotation with the very spring crops CLIP already covers. Across the northeastern tier — Washington, Yuma, Kit Carson, Logan, Phillips, and Sedgwick counties — and the southeast — Baca, Prowers, Kiowa, and Cheyenne — producers rotate fall-seeded winter wheat with spring-planted corn, grain sorghum, sunflower, and proso millet, commonly with a fallow year in between. Winter wheat is often the single largest block of insured acres on these farms, and it is planted and priced on a different calendar than the spring crops beside it. That calendar difference is the whole point of a whole-farm plan — the two halves of the rotation tend to struggle and hold for different reasons, at different times of year:

- A dry fall and winter can leave dryland winter wheat short while the following summer's row crop, planted months later, still makes a decent crop — or a hot, dry summer can burn up dryland corn after the wheat has already made a good yield. Either way, the grower's overall revenue is cushioned only if the wheat is inside the umbrella.
- A June hailstorm or a late freeze can take winter wheat just before its early-summer harvest while the later-planted spring crops go on to a normal year — or a July hail event can flatten corn weeks after the wheat is already in the bin. The staggered calendar is itself risk diversification.
- When wheat and corn prices move apart, a diversified operation's revenue is steadier than either crop alone — the exact risk pooling CLIP is designed to reward.

In each of these cases, a CLIP policy that excludes winter wheat captures only half of the diversification a Colorado dryland producer actually carries. Adding fall-seeded crops would let the plan protect the rotation as it is really farmed.

We respectfully urge the Board and the Risk Management Agency to approve AgriLogic Consulting's submission to expand CLIP to include fall-seeded, fall and winter type crops insured under Revenue Protection — winter wheat first among them. Doing so would let the umbrella reflect a producer's full rotation, broaden participation, and strengthen the whole-farm risk pooling that makes CLIP sound in the first place.

Colorado's growers know these rotations better than anyone, and the Colorado Corn Growers Association would welcome the chance to be a resource to the Board, to RMA, and to the plan's developer — with Colorado-specific data and producer input — as you consider this expansion.

Thank you for your consideration, and for the Board's continued work to strengthen the crop insurance toolbox for America's producers.

Respectfully,

[Name]
[Title], Colorado Corn Growers Association
[email] · [phone]

cc: Administrator, USDA Risk Management Agency`;

const FARMER_CLIP = `[Grower name]
[Farm / operation name]
[Mailing address]
[County], Colorado
[email · phone]

[Date]

Federal Crop Insurance Corporation
Board of Directors
c/o USDA Risk Management Agency
1400 Independence Avenue, SW
Washington, DC 20250

Re: Support for expanding Crop and Livestock Income Protection (CLIP) to include fall-seeded crops

Dear Members of the Board:

My name is [name], and I farm in [County], Colorado. I raise about [#] acres, running a dryland rotation of winter wheat with [corn, grain sorghum, sunflower, and/or proso millet]. I carry Revenue Protection on [the crops in my rotation].

I'm writing to ask the Board and the Risk Management Agency to approve AgriLogic Consulting's submission to add fall-seeded crops — especially winter wheat — to the Crop and Livestock Income Protection (CLIP) plan.

CLIP is the kind of coverage my operation needs, because my risk isn't in any one crop — it's spread across a rotation. But as it stands, CLIP would only cover my spring crops. It leaves out my winter wheat because it's a fall crop, and on my place winter wheat is the backbone of my rotation. That means the one tool built to protect my whole farm would protect only part of it.

Here is what that looks like in a real year on my ground: [Describe a real year — e.g., a dry fall and winter left my dryland wheat well under normal while my corn carried the operation; or a June hailstorm took my wheat right before harvest while my later-planted corn made a normal crop. The two crops rarely get hit the same way at the same time, which is the whole reason I farm them together — and the whole reason I'd want them in the same revenue plan.]

Adding winter wheat and other fall-seeded crops to CLIP would let the plan cover my farm the way I actually farm it. I'd sign up for coverage that reflects my real rotation, and I believe a lot of my neighbors across eastern Colorado would too.

Thank you for considering this expansion, and for your work on behalf of producers like me.

Respectfully,

[Signature]
[Name]
[County], Colorado`;

const SEEDS = [
  {
    ref: 'clip-ccga',
    title: 'CLIP support — CCGA (to FCIC/RMA via AgriLogic)',
    recipient: 'AgriLogic Consulting — for the RMA / FCIC Board submission',
    recipientEmail: '',
    subject: 'CCGA support — expand CLIP to include fall-seeded crops',
    body: CCGA_CLIP,
  },
  {
    ref: 'clip-farmer',
    title: 'CLIP support — Farmer letter (to FCIC/RMA via AgriLogic)',
    recipient: 'AgriLogic Consulting — for the RMA / FCIC Board submission',
    recipientEmail: '',
    subject: 'Producer support — expand CLIP to include fall-seeded crops',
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
