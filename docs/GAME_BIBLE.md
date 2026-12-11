# The Legend of Pikka — Game Bible & Development Canon

> **Living project specification.** This document records the agreed creative direction, story anchors, character canon, game systems, technical connections, and decisions for The Legend of Pikka. It is intended to be updated as we develop the game together.
>
> **Change control:** Established facts are marked **CANON**. Current prototype behavior is marked **IMPLEMENTED PROTOTYPE** and is not automatically a final design decision. Unconfirmed ideas are marked **PROPOSED / NEEDS AGREEMENT**. Do not silently convert a proposal into canon. When a change is agreed, update this document and its change log in the same development milestone.

- Project: The Legend of Pikka
- Primary playable hero: Knot
- Princess: Pikka
- Current web entry point: `index.html`
- Current gameplay module: `src/pixel-game.js`
- Rendered art archive: `assets/rendered/`
- Legacy Knot sheet: `assets/knot-sprites.svg`
- Browser build: GitHub Pages at [https://kraroed.github.io/The-Legend-of-Pikka/](https://kraroed.github.io/The-Legend-of-Pikka/)

---

## 1. Creative vision and pillars

### 1.1 Core identity — CANON

The Legend of Pikka is an original woodland fantasy action-adventure. Its visual target is **polished, high-detail character sprite art with the clean, clear, expressive presentation of the newly selected Knot reference**. The game is no longer targeting a constrained SNES/16-bit look. Use a refined, modern sprite-art treatment: crisp readable contours, carefully controlled pixel texture, rich dimensional shading, smooth color transitions where appropriate, expressive faces, clear material definition, and strong silhouettes. Preserve the approachable charm and instant readability of game sprites while allowing substantially more detail and finish than traditional low-resolution 16-bit art. The world, characters, environments, items, effects, and interface must all share this quality bar. All designs remain original; do not copy existing franchise artwork.

The intended experience combines:
- Exploration through a connected woodland fantasy world.
- Real-time action combat with readable enemy tells and responsive controls.
- Character-led storytelling, quests, dialogue, and memorable NPCs.
- Discoverable equipment and meaningful upgrades.
- Environmental puzzles and progression gates.
- A warm, inviting woodland identity contrasted with dangerous reptile and insect factions.

### 1.2 Visual quality bar — CANON

- Artwork must match the clean, richly rendered sprite quality of the newly selected Knot reference, not a retro 16-bit/SNES restriction.
- Use crisp contours, polished pixel-texture detailing, layered shading, subtle highlights, smooth readable forms, expressive faces, and clearly differentiated materials.
- Characters, enemies, terrain, buildings, props, effects, and interface must share coherent rendering quality, palette logic, lighting direction, outline treatment, and shading language.
- Character silhouettes must be immediately recognizable at native gameplay size, with enough detail to remain attractive when enlarged and clear when displayed at gameplay scale.
- Animation must visibly communicate walking direction, idle behavior, attacks, damage, and special actions.
- The game must not ship rough placeholder sprites or procedural circles/polygons as if they were finished character or environment art.
- Image-generation outputs are source visual references until reviewed and explicitly approved. Engine-ready sprites need correctly aligned frames and transparent backgrounds.

### 1.3 Platform

The active direction is a responsive browser game playable on iPhone, Android, and desktop. The original Swift/SceneKit concept was moved to a web implementation because an available Xcode/iOS SDK build environment was not available. A browser implementation does not preclude a future native wrapper, but native packaging is not a current requirement.

---

## 2. Story and world

### 2.1 Story premise — CANON ANCHOR

The title is **The Legend of Pikka**. The player controls **Knot**, a woodland hero, on an adventure whose central objective is to rescue **Princess Pikka**. The current game introduction states that Knot sets out on a quest to rescue Princess Pikka. The current prototype's victory screen names **Shannon** as the defeated antagonist.

These are established story anchors. The detailed history, motivations, relationships, chapter structure, and ending have not yet been fully agreed and must not be invented as settled lore.

### 2.2 Story structure — PROPOSED / NEEDS AGREEMENT

Use the following as a planning framework, not locked story:
1. **The call to adventure:** Knot learns that Princess Pikka is in danger and that the woodland is threatened.
2. **The woodland journey:** Knot helps woodland communities, earns trust, discovers the source of the threat, and gains equipment.
3. **The deeper danger:** New regions, dungeons, enemy factions, puzzles, and boss encounters reveal the scale of Shannon's threat.
4. **The rescue and resolution:** Knot confronts Shannon, reaches Princess Pikka, and resolves the central conflict.

The exact inciting incident, Shannon's identity and motives, Pikka's agency and role, region names, dungeon sequence, supporting cast arcs, and ending remain open for collaborative agreement.



### 2.4 The Great Withering and Ancient Guardians — CANON DIRECTION

The user has approved the following foundational story decisions:

- **The Great Withering:** A natural imbalance—combining failing underground springs, excessive Heartroot growth in some places, and disruption of the natural renewal cycle—forced the ancient guardians to make an extremely difficult decision. Present-day effects develop gradually.
- **Divided guardians:** The guardians did not agree about the decision or its consequences. Their disagreement led to different fates: some became dormant, some disappeared, and the possibility that some remain alive is retained.
- **Nature of the guardians:** They are extraordinary woodland beings with recognizable animal identities and a deep connection to Heartroot and natural forces. They are not ordinary animals and not generic, interchangeable spirits.
- **The Ancient Order:** There was a larger order of guardians and a smaller ruling council. The council made the Great Withering decision; the larger order was not necessarily unanimous. The exact number, membership, ranks, and titles are not established.
- **Different sacrifices:** The guardians' fates involve a combination of physical transformation into Heartroot, surrendering power, binding themselves to regions or Heartroot channels, and refusal or departure. The specific guardians and precise mechanics are still to be developed.
- **Shannon's connection:** Shannon's motivation combines personal experience growing up in a forgotten region, a family legacy of unsuccessful reform, and firsthand witness to suffering in other communities. Shannon sincerely seeks to end the injustice; a secret desire for power is not the motivation.

These are approved story directions. Specific guardian names, factions, chronology, exact mechanics of each sacrifice, and detailed events remain subject to collaborative development and must not be silently promoted to canon.

### 2.14 Pikka responds to the community's suffering — CANON DIRECTION

Pikka is visibly affected by the abandoned homes, damaged farmland, and neglected water channels. She recognizes that her family's history may be connected to the community's suffering, but does not presume to know the full truth or claim responsibility for decisions she has not yet uncovered.

Rather than defend the royal family, demand forgiveness, or promise a solution she cannot guarantee, Pikka asks what the community needs now and listens. Her first response is practical help and attention to the people living with the consequences. She begins taking responsibility for what she can do in the present while continuing to investigate the past.

This does not settle the community's view of the royal family or guarantee trust. The leader and residents retain their own perspectives; Pikka must demonstrate through subsequent actions that her concern is genuine. Exact dialogue, immediate needs, and the practical task she undertakes remain **PROPOSED / NEEDS AGREEMENT**.

### 2.13 Physical evidence of the old arrangement's consequences — CANON DIRECTION

The regional leader challenges Pikka's initial hope of restoring the old agreement by showing her the physical condition of the community's surroundings:

- **Abandoned homes:** Places where families and residents could no longer sustain their lives in the region.
- **Damaged farmland:** Land weakened by unreliable water and gradual environmental deterioration.
- **Neglected water channels:** Sections of the old network that once connected the region to the wider distribution system but are now damaged or no longer maintained.

The leader lets the visible condition of the region speak for itself rather than relying on accusations or a dramatic confrontation. Pikka must confront the consequences of the old arrangement through what she can see. The evidence demonstrates real harm but does not by itself establish every historical cause, decision, or person's responsibility. Exact locations, visual details, and scene sequence remain **PROPOSED / NEEDS AGREEMENT**.

#### 2.14 Coordinating the community's first response — CANON DIRECTION

Pikka coordinates a combined first response to the community's needs:

- **Organize local participation:** Residents organize and contribute their knowledge of the waterway, local conditions, and neglected protections.
- **Assess the damaged channel:** Waterway specialists inspect the channel and identify work that can be performed safely without worsening instability.
- **Begin a limited repair:** Residents and specialists begin careful local repairs intended to restore immediate water access while investigation of the wider distribution network continues.

Pikka coordinates and participates, but the work depends on resident knowledge and specialist judgment. This response avoids rushing to activate an unfamiliar ancient mechanism. It does not restore the whole network, resolve the historical injustice, or settle the causes of the wider imbalance. Specific repair methods, hazards, work sequence, and outcome remain **PROPOSED / NEEDS AGREEMENT**.

### 2.13 The community's request for Pikka's help — CANON DIRECTION

The regional community asks Pikka to help with three connected priorities:

- **Immediate water access:** Help repair a damaged channel so residents can use the water again. This is a local response, not a restoration of the entire regional network.
- **Wider investigation:** Continue investigating why water was redirected and whether other communities remain affected. The causes, chronology, and responsibility remain unresolved.
- **Community-led protections:** Involve residents in rebuilding neglected structures and practices that helped protect the community and its water. Local knowledge and participation shape the work; the community is not a passive recipient of royal help.

Pikka responds through practical service while continuing to investigate the old arrangement. The immediate repair, wider inquiry, and local rebuilding are connected but distinct responsibilities. No single repair resolves the historical injustice or restores the whole network. Specific locations, methods, resident roles, and event sequence remain **PROPOSED / NEEDS AGREEMENT**.

## 2.12 Disagreement over restoring the old agreement — CANON DIRECTION

The characters disagree about what the historical clues mean for the Greenwood's future:

- **Pikka initially values the agreement's purpose:** Shared stewardship among the royal family, guardians, and regional communities seems worth recovering. She does not yet fully understand the arrangement's practical history or failure.
- **The regional leader rejects an uncritical return:** The old arrangement failed to protect their community. Its promises cannot erase unequal consequences, and simply restoring it could reproduce injustice.
- **The guardian warns against repeating the past:** The original system was contested; even the ancient guardians disagreed about its design and the decision made during the Great Withering. The full disagreement remains unexplained.

The characters begin to distinguish the agreement's worthwhile ideals from the flawed and unequal system that developed around them. The Greenwood needs a better future, not a return to an idealized past. Exact dialogue, examples, emotional turns, and evidence that changes each character's understanding remain **PROPOSED / NEEDS AGREEMENT**.

### 2.11 Shared interpretation of the historical clues — CANON DIRECTION

The three historical fragments are interpreted through distinct perspectives:

- **Pikka — royal responsibility:** Her knowledge of forgotten family traditions helps her recognize the royal dimension of the inscription and connect it to the family's lost stewardship role. She does not know the complete duties or history.
- **Regional leader — community consequences:** The leader understands the lived effects of unequal water access and neglected protections, and challenges whether the old arrangement was genuinely fair in practice. Their testimony is essential but is not a complete account of the agreement.
- **Guardian — ancient agreement:** The guardian recognizes that the fragments touch the agreement's deeper history but remains cautious about explaining what happened. The guardian's recognition is not a complete or unquestionable account.

No single character possesses the whole answer. The group must compare, question, and reconcile its perspectives. Exact dialogue, disagreement, further evidence, and eventual interpretation remain **PROPOSED / NEEDS AGREEMENT**.

### 2.10 Historical clues revealed by the mechanism — CANON DIRECTION

The mechanism's partial response reveals three connected fragments:

- **Partial distribution map:** It shows how water was intended to reach communities across the Greenwood through the regional network. It is incomplete and does not establish every branch's practical operation.
- **Shared-responsibility inscription:** It indicates that regional communities, ancient guardians, and the royal family each held responsibilities for maintaining the water network. The full agreement and precise duties remain unknown.
- **Warning about imbalance:** It cautions that changing the network's balance could endanger regions beyond the immediate site. It does not identify who altered the system or explain their motives.

Together, these fragments suggest the waterway was part of a wider agreement connecting the Greenwood's regions and people. They are partial historical evidence, not a complete or infallible account. Exact map details, wording, agreement terms, and later interpretation remain **PROPOSED / NEEDS AGREEMENT**.

### 2.9 Partial activation of the altered waterway — CANON DIRECTION

Pikka's cautious partial activation of the altered regulating mechanism produces three connected effects:

- **Former route revealed:** Water briefly follows the old distribution pattern, showing how regional branches once connected. This is a temporary demonstration, not a lasting restoration.
- **Historical fragment exposed:** The mechanism reveals a limited clue about its original purpose, but not the full agreement, all alteration history, or the identity of those responsible.
- **Temporary instability:** Activation disturbs the weakened waterway and creates an immediate flow problem. Pikka works with local residents and waterway specialists to contain it safely.

This event combines investigation, environmental consequence, and community cooperation. Pikka does not resolve the danger alone; one mechanism does not restore the wider network or reverse the Great Withering. The exact activation method, clue, instability, containment challenge, and gameplay implementation remain **PROPOSED / NEEDS AGREEMENT**.

### 2.8 The waterway regulator and regional gates — CANON DIRECTION

The approved investigation reveals three connected features in the shared waterway network:

- **Ancient regulating mechanism:** A purpose-built mechanism once helped regulate water movement through the network.
- **Connected regional gates:** Multiple gates controlled branches serving separate communities, suggesting the original design distributed water across regions rather than serving only one settlement.
- **Later alterations:** Parts of the original structures were modified, showing that the network's operation changed over time. Physical evidence does not yet establish who made the alterations, when, or whether each change was deliberate.

The combined evidence suggests a system originally designed for shared distribution whose later operation diverged from that design. It does not establish the original agreement's exact rules, the mechanism's full capabilities, or the motives and identities of those responsible. Further evidence is required; these details remain **PROPOSED / NEEDS AGREEMENT**.

### 2.7 The shared waterway network — CANON DIRECTION

The approved discovery at the regional community's damaged waterway reveals that it was part of a **shared distribution network serving multiple communities**. Evidence indicates a combination of:

- **Gradual natural failure:** Some channels and connected systems deteriorated as underground springs weakened and the wider natural balance faltered.
- **Uneven redirection:** Other alterations appear to have redirected water, producing unequal distribution among regions.
- **Unresolved responsibility:** The physical evidence does not establish who made the changes, when they occurred, whether each redirection was intentional, or the exact obligations in the original agreement.

This connects the Great Withering's natural imbalance with historical decisions and unequal consequences. Neither a purely natural explanation nor a single deliberate cause is established. Pikka must compare the physical evidence with community testimony, surviving records, and guardian knowledge. The exact network layout, chronology, mechanisms, and responsible parties remain **PROPOSED / NEEDS AGREEMENT**.

### 2.6 The forgotten arrangement and regional consequences — CANON DIRECTION

The approved story direction connects the regional communities' suffering to the forgotten arrangement among the royal family, ancient guardians, and Greenwood communities. A regional leader whose community suffered under that arrangement describes three interconnected consequences:

- **Water deprivation:** access to sustaining water was weakened or became less reliable.
- **Land deterioration:** disrupted water and natural renewal contributed to gradual decline of woodland and productive land.
- **Abandoned protections:** the community's former relationship with guardians and the protections associated with the old agreement faded, leaving residents more exposed as the Great Withering's effects accumulated.

These consequences reinforce one another. The leader's testimony is an important lived perspective, not a complete or infallible account of the historical arrangement. Pikka must compare it with other evidence and perspectives. The exact mechanisms, local history, degree of intentional favoritism, and specific testimony remain **PROPOSED / NEEDS AGREEMENT**.

### 2.5 The future of Heartroot — CANON DIRECTION

The user has approved a combined direction for the ultimate restoration:

- Restore the natural systems damaged by the Great Withering, including the Deep Springs, ancient waterways, and the cycle of growth and renewal.
- Establish a new agreement in which the regions and their communities share responsibility for Heartroot and have a meaningful voice in decisions affecting the Greenwood.
- Transform Heartroot so its network can adapt to regional needs and cannot be permanently controlled in a way that sacrifices distant regions for a central core.

The ending is not a simple return to the old system. The Greenwood heals and changes. Shannon's demand for justice becomes part of the solution, while the dangerous methods used to force change remain subject to accountability and consequences.

The exact mechanism of transformation, governance structure, and Shannon's final fate remain to be developed collaboratively.

### 2.3 World-building principles — CANON

- The world is a woodland fantasy setting populated by anthropomorphic mammals, birds, reptiles, and insects.
- Towns, trails, forests, waterways, caves, ruins, and other regions should feel inhabited and culturally coherent.
- Friendly communities should have recognizable trades, customs, architecture, clothing, and useful local knowledge.
- Environments must support exploration and gameplay, not merely serve as decorative backdrops.
- New regions should introduce distinct visual palettes, terrain, hazards, inhabitants, music, and gameplay mechanics.

---

## 3. Character canon

### 3.1 Knot — playable hero — CANON

Knot is the player's hero. **Knot is not Pikka.** He is an anthropomorphic squirrel with an Elvish woodland-adventurer design.

Approved defining traits:
- Compact, appealing, toy-like proportions with a readable heroic silhouette.
- Brown squirrel fur and a lighter muzzle, small nose, and expressive white eyes with pupils.
- Pointed Elvish ears with pink inner details.
- Large, bushy, curled squirrel tail with a lighter tip; the tail is a signature silhouette feature.
- **Reddish copper Elvish clothing:** a reddish copper tunic and matching pointed copper cap, using darker russet shadows and warm copper highlights. This is Knot's signature clothing palette and intentionally differentiates his silhouette from familiar green-clad fantasy heroes.
- Dark belt with a gold buckle.
- Short brown arms and legs, with suitable boots/footwear.
- Wooden sword as the starting primary weapon.
- Returning acorn boomerang as a secondary weapon acquired through progression.

Knot must remain recognizably the same character from every direction and in every animation. Clothing, facial proportions, tail shape, and palette must not drift between sprite sheets, portraits, cutscenes, or rendered references without agreement.

### 3.1.1 Knot's name — hidden symbolism — CANON THEMATIC DIRECTION

Knot's name carries a deeper meaning that remains unknown to the characters, including Knot, until the conclusion of the game. At the beginning it should sound ordinary, unimpressive, or irrelevant. It is not a prophecy, a title, or a sign that he was secretly chosen for greatness.

The symbolism is a knot in a tree trunk:
- What can look like a defect, scar, or irregularity is also evidence of growth and survival. The tree has grown around a branch or endured damage; the grain bends around that place, making it a distinctive part of the trunk.
- Knot likewise becomes resilient through experience, adaptation, perseverance, and the choices he makes to protect others. His greatness is earned, not predetermined.
- At the story's conclusion, his name is understood as a symbol of the strength and remarkable growth within the tree nourished by Heartroot. What might have been dismissed as a flaw becomes part of the tree's enduring character.

The audience should recognize this as a meaning that was present all along, not as an early prophecy or repeated explanation. The name remains simply **Knot**; its significance is revealed rather than turned into an honorific. The exact reveal scene, speaker, wording, visual staging, and the origin of who named him remain open for future development.


### 3.1.2 Knot's name revelation — combined conclusion approach — CANON DIRECTION

The user approved a combined approach for revealing the hidden symbolism of Knot's name at the conclusion:

- **Ancient guardian:** Explains the history or significance of an extraordinary tree nourished by Heartroot. A knot in its trunk may look like damage or a flaw, but it records survival and the tree's growth around a wound; the surrounding grain makes it a distinctive part of the trunk's strength.
- **Pikka:** Recognizes the connection between the tree and Knot. The recognition is personal and earned, not a prophecy or discovery of a secret destiny.
- **The Greenwood's communities:** Carry the symbolism forward after the adventure. It becomes a shared emblem of resilience and strength grown through hardship, not a royal title or honorific imposed on Knot.

This is an approved reveal structure, not a finalized scene. The exact guardian, tree, location, dialogue, staging, and the communities' expression of the symbolism remain open.

Safeguards: the name is not magical or prophetic; the guardian does not declare Knot chosen; Pikka recognizes the parallel; the communities give it a wider legacy; and Knot's greatness remains earned through his actions, perseverance, adaptation, and choices to protect others. The audience should understand the meaning only at the conclusion. Knot remains simply Knot.



### 3.1.3 The First Tree — Heartroot's living witness — CANON DIRECTION

The user approved a combined identity for the ancient tree at the center of Knot's final name revelation:

- It is the **oldest living tree in the Greenwood**, associated with the place where Heartroot first emerged.
- It is **directly connected to Heartroot**, as a living extension or expression of the ancient root network.
- It **survived the Great Withering** and bears the history of that survival. A distinctive knot in its trunk provides the final visual and thematic connection to Knot's name.
- It serves as both an origin landmark and a living witness, connecting the Greenwood's beginnings, the ancient catastrophe, the present restoration, and the communities' shared future.

This foundational identity is approved. Its exact name, appearance, location, the history of the knot, whether it visibly changes during restoration, and the precise nature of its Heartroot connection remain open. The tree did not choose Knot or cause his name.



### 3.1.4 The First Tree — visual character — CANON DIRECTION

The user approved a combination of three visual qualities for the First Tree:

- **Magnificent and alive:** It feels like a thriving, extraordinary ancient tree, not a dead monument or ruined stump. Its life and presence are unmistakable.
- **Weathered by history:** Bark, trunk, and branches show age and survival. Scars, weathering, and twisted growth suggest that it endured the Great Withering and many seasons before and after it.
- **A distinctive knot around an ancient wound:** One remarkable area of the trunk shows how the tree grew around an old wound or lost branch. The grain twists around this feature, making it a natural part of the tree's strength and identity.

The tree balances grandeur, vitality, and visible hardship. Its appearance communicates that survival did not mean remaining untouched; it continued to grow and became distinctive through what it endured.

This visual direction is approved. Exact silhouette, scale, bark pattern, branch structure, foliage, lighting, and knot design remain open. The knot should look like a believable feature of living wood, not a carved symbol or face-like marking.


### 3.1.5 The First Tree's guardian — CANON RELATIONSHIP DIRECTION

The user approved a combined relationship between the ancient guardian and the First Tree. The guardian is:

- **Protector:** The guardian has watched over the First Tree and helped safeguard it through generations.
- **Caretaker:** The guardian tends to the tree and understands its living history, needs, and changes.
- **Living companion:** The guardian shares a deep bond with the tree and has personally experienced its survival and suffering.

The guardian is not merely a keeper of historical records. Its knowledge comes from a relationship lived over a very long time, giving its explanation of the tree's history personal weight. The relationship reaches back before the Great Withering.

The exact guardian identity, species or form, name, personality, abilities, and precise nature of the bond remain open. The bond does not imply ownership of the tree or unilateral control over Heartroot.


### 3.1.6 The First Tree's guardian — nature — CANON DIRECTION

The user chose a **unique ancient being**, neither an ordinary animal nor a tree, with a recognizable woodland identity.

The guardian is a singular member of the ancient order: extraordinary and deeply rooted in the Greenwood's natural world, but not reducible to an everyday animal, a talking tree, or a generic disembodied spirit. Its identity should be memorable and specific to this place and its long relationship with the First Tree.

This choice establishes the guardian's nature, not its final appearance or abilities. Its species or classification, name, silhouette, materials, clothing or adornments, voice, personality, and any powers remain open. Preserve its approved role as the First Tree's protector, caretaker, and living companion; the bond does not grant ownership or unilateral control over Heartroot.


### 3.1.7 The First Tree's guardian — personality — CANON DIRECTION

The user approved a combination of three complementary traits:

- **Gentle and patient in ordinary moments:** Compassionate, observant, and slow to judge. Its age gives it perspective, not indifference.
- **Mysterious when speaking of the past:** It does not casually reveal ancient history. Its words may be measured and evocative, reflecting the weight of memories and truths it has carried for ages. Mystery comes from restraint and experience, not deliberate obscurity.
- **Formidable when protecting the First Tree:** Its gentleness is not weakness. When the tree or those under its protection face genuine danger, its resolve and ancient power become unmistakable.

These qualities coexist rather than becoming separate personalities. The guardian can be welcoming without being naïve, mysterious without being evasive, and powerful without being aggressive.

The exact voice, mannerisms, humor, emotional vulnerabilities, boundaries, and behavior in specific scenes remain open.


### 3.1.8 The First Tree's guardian — communication — CANON DIRECTION

The guardian uses a combination of ordinary spoken communication and a deeper connection through the First Tree and Heartroot:

- **Spoken voice:** It can speak aloud when interacting with visitors and other characters, giving it a recognizable voice and allowing natural conversation.
- **Tree-borne communication:** Through its bond with the First Tree, it can communicate in ways carried through the living tree and its surroundings.
- **Deeper Heartroot connection:** In more intimate or significant moments, communication may extend through the Heartroot, conveying impressions, memories, or feelings beyond ordinary speech.

These modes complement one another. The guardian need not speak cryptically at all times; its deeper communication should feel distinct from ordinary conversation.

Exact mechanics, range, limitations, sensory presentation, who can perceive or understand these communications, and whether it can communicate with distant guardians remain open. This ability does not imply ownership or unilateral control of the Heartroot.


### 3.1.9 The First Tree's guardian — visual direction — CANON DIRECTION

The guardian's approved visual direction combines elegance, ancient organic character, and majesty:

- **Graceful and elegant:** A fluid, memorable silhouette and natural dignity; not clumsy or monstrous.
- **Ancient and organic:** Natural materials and details such as bark-like textures, moss, and root-like elements should feel like living parts of its body, not costume or random decoration.
- **Majestic and quietly imposing:** Its presence communicates an extraordinary being with a profound place in Greenwood history. Its stature comes from design and bearing, not simply size or aggression.
- **Visibly alive:** Despite its age and organic features, it feels vital and expressive, consistent with its gentle, patient personality and formidable protective nature.

Its silhouette must be distinctive and recognizable at a glance. The design should support its established relationship with the First Tree as protector, caretaker, and living companion.

Exact species-like identity, body plan, proportions, colors, face, materials, adornments, scale, and animation design remain open. This direction does not approve a final character model or artwork.


### 3.1.10 The First Tree's guardian — scale and presence — CANON DIRECTION

The guardian has an approved variable presence:

- **Usual presence:** Larger than life, clearly taller and more imposing than Knot and Pikka, while remaining approachable in conversation and close interaction.
- **Greater protective presence:** When the First Tree is threatened, it can reveal a much greater scale or presence, emphasizing its ancient power and resolve.
- **Smaller presence:** It can make itself smaller when circumstances call for intimate interaction or practical movement among the Greenwood's inhabitants.

This flexibility should express the guardian's extraordinary nature, not function as a convenient trick without limits. Its normal form remains visually consistent and recognizable. Changes in scale preserve its graceful, organic, majestic, living character.

Exact size, range of variation, physical mechanism, whether the change is literal growth or an altered manifestation, costs or limitations, and staging remain open.



**Main playable-character rule:** Knot remains the main playable hero and the player's central adventure perspective. The primary gameplay journey, exploration, and player-facing progression are centered on Knot. Pikka remains a major, active supporting character with her own agency and consequential story actions, but parallel Pikka scenes or investigations must not displace Knot as the primary playable protagonist.

### 3.2 Princess Pikka — CANON ROLE

Pikka is the princess character and the central rescue figure, analogous in broad narrative function to a classic fantasy princess. She is **not** the playable hero. Her detailed appearance, personality, abilities, history, and degree of agency in the story remain to be defined together. Do not assume she is passive or create final art before her design is agreed.


### 3.2.2 Fern — Pikka's alias and royal stewardship — CANON DIRECTION

The user selected **Fern** as the alias Princess Pikka gives Knot during their first encounter. The name is meaningful beyond concealing her identity: it evokes the Greenwood's plant life and the natural world she is responsible for protecting.

Approved thematic direction:
- Pikka's royal role is one of **caretaking and protection**. Her responsibility is to safeguard the kingdom's residents, not simply to hold authority over them.
- Her concern extends beyond the people to the living systems that sustain them: forests, plant life, waterways, and the life force connected through Heartroot.
- Her connection to plant life represents nurturing, preservation, renewal, and protection while the Greenwood's natural balance is failing.
- Royal authority should be framed as stewardship and service, not ownership or entitlement.
- Her royal lineage may have an ancestral or traditional relationship with plant life and the stewardship of Heartroot.

The user has approved a combination of a known royal stewardship tradition and a deeper, initially unknown connection to Heartroot:
- Pikka has been raised knowing that her royal responsibility is to care for and protect the kingdom's residents and preserve the living natural world that sustains them.
- She knows that the royal family bears a responsibility connected to Heartroot, but the true nature and significance of that relationship are a forgotten kingdom mystery. Pikka does not begin the adventure understanding the full truth.
- The adventure gradually reveals this deeper relationship. Pikka's discovery is **one of the keys to establishing harmony** in the ending.
- Her role is not to own, command, or single-handedly repair Heartroot. The restoration also requires the contributions and choices of Knot, Shannon, the guardians, and the Greenwood's regional communities.
- Her lineage may preserve an inherited relationship, duty, knowledge, or capacity to cooperate with Heartroot. The exact form remains open.

The historical origin, rituals, symbols, and precise nature of the royal family's connection remain **PROPOSED / NEEDS AGREEMENT**. Do not assume Pikka has plant-control magic or exclusive authority over Heartroot. Her care, choices, discoveries, and ability to help bring people and regions together remain central.

### 3.2.1 Knot and Pikka — relationship premise — CANON DIRECTION

- Knot and Princess Pikka begin as strangers; they have no established friendship or prior personal relationship before the opening attack.
- Their first meeting occurs during Shannon's attack on Briarhaven, amid the Lanternwake chaos.
- Neither initially knows the other's identity. They cooperate first, then later discover that she is the princess and he is the woodland hero who helped her.
- Their initial connection is earned through action rather than titles. Knot is helping residents escape; Pikka is actively helping people and refuses to abandon them.
- Both contribute meaningfully to the immediate danger. Knot does not single-handedly rescue Pikka, and Pikka is not a passive rescue objective.
- They are separated before they can fully understand the encounter. The later identity revelation complicates their relationship rather than instantly establishing trust.
- Their eventual bond and the precise staging, dialogue, and separation remain to be developed.


### 3.2.2 First encounter separation — CANON DIRECTION

The user has approved a combined story beat for the end of Knot and Pikka's first encounter:

- Pikka stays behind during the Briarhaven attack to help residents trapped behind a damaged passage escape.
- Knot sees another group of villagers in immediate danger and chooses to rescue them rather than pursue or reach Pikka.
- The attack damages or collapses the passage between them, preventing Knot from returning to her.
- In the confusion, Shannon's forces capture Pikka.
- Knot does not know whether Pikka escaped, was captured, or survived; he only knows that he could not reach her after choosing to save the villagers.
- Pikka has seen Knot choose to protect others. Neither character's compassion or agency is undermined by the separation.

The exact staging, hazards, passage failure, capture mechanics, and what either character sees or hears as they are separated remain open for development.

### 3.3 Friendly and allied species — CANON

Hero-leaning characters may be woodland mammals and birds, including:
- Squirrels and chipmunks: villagers, merchants, guides, scouts, adventurers.
- Beavers: builders, bridge keepers, carpenters, waterway guardians.
- Sparrows and other small birds: couriers, messengers, shopkeepers, storytellers, guides.
- Hawks and other larger birds: sky guardians, watch captains, aerial scouts, allies.
- Other woodland mammals as appropriate to each region and occupation.

Species are a creative guide, not an absolute morality rule; individual exceptions can add depth.

### 3.4 Talking NPC clothing — CANON

Every friendly or neutral NPC who addresses the player must wear human-like attire appropriate to their surroundings, culture, and occupation. Clothing may include tunics, jackets, aprons, belts, bags, scarves, hats, boots, armor, tools, badges, and trade-specific accessories.

Examples:
- Beaver bridgewright: work apron, tool belt, sturdy clothes, carpentry tools.
- Sparrow courier: fitted jacket, scarf, satchel, and messenger details.

Clothing is part of character storytelling and should be designed into the sprite, not added as an afterthought.

### 3.5 Antagonist species — CANON

Reptiles and insects are the principal enemy-leaning factions:
- Lizards and geckos: quick raiders, ambushers, cave dwellers.
- Crocodilians: heavily armored swamp foes, guardians, and potential minibosses.
- Beetles: armored ground enemies, chargers, burrowers.
- Wasps and hornets: flying patrols and ranged attackers.
- Spiders and other insects: traps, ambushes, poison, and dungeon threats.

Each enemy type needs its own silhouette, palette, movement, attack behavior, hit reaction, and readable combat tell. Bosses should be memorable, larger, more expressive interpretations of their species.

### 3.6 Named prototype NPCs — IMPLEMENTED PROTOTYPE

- **Bramble:** beaver NPC; currently offers a sword-tempering service. The prototype depicts him in work clothing, an apron, and a tool belt. His deeper biography and permanent story role remain open.
- **Pip:** sparrow NPC; currently gives a missing-message-parcels quest. The prototype depicts Pip in a courier jacket, scarf, and satchel. Pip's deeper biography and permanent story role remain open.

### 3.7 Antagonist named in prototype — IMPLEMENTED STORY ANCHOR

- **Shannon:** named on the current prototype victory screen as the antagonist Knot defeats. Shannon's species, visual design, motives, powers, history, and exact relationship to Pikka are not yet established canon.

---

## 4. Visual asset system and character-to-art connections

### 4.1 Permanent rendered-art archive

All generated and approved visual references must be saved under `assets/rendered/`. Its README defines archive rules and the asset manifest. Keep original renders; create new versioned files rather than overwriting.

Recommended categories:
- `assets/rendered/characters/`
- `assets/rendered/environments/`
- `assets/rendered/items/`
- `assets/rendered/ui/`
- `assets/rendered/concepts/`

### 4.2 Asset IDs and traceability

Give every meaningful art asset a stable ID, for example:
- `ART-KNOT-###` — Knot sprite sheets, portraits, expressions, attack frames.
- `ART-Pikka-###` — Princess Pikka.
- `ART-NPC-BRAMBLE-###`, `ART-NPC-PIP-###` — named NPCs.
- `ART-ENEMY-LIZARD-###`, `ART-ENEMY-BEETLE-###` — enemy families.
- `ART-ENV-MEADOW-###` — meadow tilesets, props, backgrounds.
- `ART-ITEM-OAKBLADE-###`, `ART-ITEM-BOOMERANG-###` — equipment and item art.

Every manifest entry must state:
1. Asset ID and exact repository path.
2. Character, environment, item, animation, or interface element represented.
3. Status: concept, review, approved, production, or superseded.
4. Sprite dimensions, cell size, row/column layout, frame order, directions, and animation labels when applicable.
5. Associated game entity/system and implementation file.
6. Source render or predecessor asset, if derived from one.

### 4.3 Existing art mapping — IMPLEMENTED PROTOTYPE / NOT FINAL

| Asset ID | Repository file | Used for | Status / limitation |
|---|---|---|---|
| ART-KNOT-001 | `assets/knot-sprites.svg` | Legacy Knot prototype in `src/pixel-game.js` | 160×160 SVG sheet, 4×4 cells of 40×40; rows down, left, right, up. Retired and superseded; do not use as the production art foundation. |
| ART-KNOT-003 | `assets/rendered/characters/knot-animation-concept-sheet-v01-review.png` (repository binary archive pending) | High-detail Knot animation concept: directional walk/idle, sword attacks, hurt, jump, item use, celebration, defeat, expressions, turnarounds, and equipment motifs. | Concept reference only; generated 1536×1024 PNG, not frame-aligned or engine-ready. Original is archived in the user's ChatGPT Library at `/The Legend of Pikka/Rendered Artwork/Knot Animation Concept Sheet v01.png`. A repository binary copy is still outstanding. Review and individually extract poses before production conversion. |
| ART-ENV-MEADOW-001 | Meadow tile and scenery drawing in `src/pixel-game.js` | Whispering Meadow | Prototype-only procedural tiles and props; not a finished environment tileset. |
| ART-NPC-BRAMBLE-001 | NPC drawing function in `src/pixel-game.js` | Bramble | Prototype-only runtime drawing; replace with a cohesive authored NPC sheet. |
| ART-NPC-PIP-001 | NPC drawing function in `src/pixel-game.js` | Pip | Prototype-only runtime drawing; replace with a cohesive authored NPC sheet. |
| ART-ENEMY-LIZARD-001 | Enemy drawing function in `src/pixel-game.js` | Lizard | Prototype-only runtime drawing; replace with a cohesive authored enemy sheet. |
| ART-ENEMY-BEETLE-001 | Enemy drawing function in `src/pixel-game.js` | Beetle | Prototype-only runtime drawing; replace with a cohesive authored enemy sheet. |

### 4.4 Knot animation concept review — IMPLEMENTATION NOTES

The ART-KNOT-003 reference is a labeled presentation sheet, not a conventional sprite atlas. It contains a dark opaque background, headings, unevenly spaced character poses, decorative slash effects, expression portraits, and equipment icons. It must not be loaded directly into the game canvas or treated as a uniform grid.

Before production integration:
- Preserve the untouched master PNG in the archive; never overwrite it with crops or edits.
- Create derived transparent PNG assets in a separate runtime folder, each linked to ART-KNOT-003.
- Manually isolate and validate each pose; do not assume equal cell dimensions or infer frame boundaries from the labels.
- Rebuild walk cycles with consistent per-frame canvas bounds, foot baseline, pivot/anchor, character scale, and directional facing.
- Verify that the four directions are truly distinct and that the back-facing frames remain consistent with Knot's approved tail, ears, cap, tunic, and belt.
- Treat the shown sword slash and blue item-use effects as visual concepts; separate character frames from effects so timing and hitboxes can be controlled in code.
- Generate a clean transparent production sheet only after the isolated frames have been reviewed at native gameplay size.

### 4.5 Required production art set — PROPOSED NEXT ART MILESTONE

Create and review a coherent production set before replacing runtime art:
- Knot: four-direction idle, walk cycles, sword attacks, damage, item-use, and any required special animations.
- Princess Pikka: agreed character turnaround, expressions, and story/gameplay poses.
- Bramble and Pip: four-direction movement where needed, idle, dialogue/interaction poses, and clothing details.
- Initial lizard and beetle enemies: idle/movement, attack, damage, defeat.
- Meadow environment: seamless ground tiles, path edges/corners, forest boundaries, trees, shrubs, rocks, flowers, signs, chest, and readable collision/foreground layers.
- Core equipment and collectibles: wooden sword, acorn boomerang, forest nuts, message parcels, chest, and upgrade visuals.
- Interface: consistent HUD, dialogue box, menus, inventory and item icons.

A rendered concept must be visually reviewed before it is called approved or integrated as a production asset.

---

## 5. Gameplay loop and controls

### 5.1 Intended core loop — CANON DIRECTION

1. Explore a region and talk to its inhabitants.
2. Learn about local needs, story clues, and obstacles.
3. Fight enemies, collect resources, and find secrets.
4. Complete quests, solve environmental puzzles, and earn equipment or upgrades.
5. Use new abilities and equipment to reach previously inaccessible areas.
6. Defeat major threats and advance the story toward rescuing Princess Pikka.

### 5.2 Browser prototype controls — IMPLEMENTED PROTOTYPE

| Action | Desktop | Touch |
|---|---|---|
| Move | Arrow keys or WASD | On-screen virtual stick |
| Sword attack | Space | A / SLASH |
| Interact / talk / open chest | X or Enter | X / INTERACT |
| Throw acorn boomerang | B | B / THROW |
| Pause / resume | Escape or pause button | Pause button |

Controls must remain usable on phone screens, must not cause accidental page scrolling, and must provide immediate visual feedback. The current prototype uses a virtual stick with pointer and explicit touch event handling. Device testing is still required to verify real iOS behavior.

### 5.3 Combat — IMPLEMENTED PROTOTYPE BASELINE

- Knot faces the direction of movement.
- Sword attack affects nearby enemies in a short range.
- Defeated prototype enemies award two forest nuts.
- Enemies pursue Knot when he is nearby and can damage him on contact.
- The hero has six hearts in the current prototype; taking damage temporarily grants an invulnerability window.
- The current prototype includes a lizard and a beetle as test enemies.

Future combat needs readable attack windups, hitboxes, knockback, hit reactions, distinct enemy behaviors, balanced damage, and clear feedback. These refinements are not yet complete.

### 5.4 Interaction and quests — IMPLEMENTED PROTOTYPE BASELINE

- Talking to an NPC opens a dialogue panel.
- Pip starts a three-parcel retrieval quest. Collecting three parcels and speaking to Pip again awards five forest nuts.
- Bramble offers to temper the wooden sword for eight forest nuts. The player must confirm by interacting a second time before the currency is spent.
- A meadow chest grants the Acorn Returning-boomerang.
- Interactions should explain costs and rewards before committing resources. Never consume currency or unique materials without clear player confirmation.

### 5.5 Progression gates — CANON DIRECTION

Items and abilities should unlock new combat options, puzzle solutions, routes, or exploration opportunities. A new item should have a clear purpose and should be used again after the moment it is obtained. Avoid upgrades that are only numerical or cosmetic unless they also serve a deliberate collection purpose.

---

## 6. Equipment, items, and upgrade progression

### 6.1 Equipment philosophy — CANON

- Basic equipment may be found, earned, or given through story and exploration.
- Some equipment can be upgraded over time.
- Advanced upgrades should be earned through meaningful progress: quests, exploration, rare materials, NPC craftsmanship, trials, or boss victories.
- Upgrades should change function, combat behavior, puzzle access, or traversal where appropriate.
- Legendary equipment may have a long multi-stage arc. Existing franchise weapons are inspiration only; all weapons and names in this game must be original.
- Explain upgrade costs and effects before asking the player to confirm.

### 6.2 Current prototype items

| Item / resource | Role | Current behavior | Connection |
|---|---|---|---|
| Wooden Sword | Starting weapon | Basic close-range attack; one damage per hit in prototype | Knot starting equipment; combat system in `src/pixel-game.js` |
| Tempered Oakblade | First sword upgrade | Costs 8 forest nuts; two damage per hit in prototype | Bramble's upgrade service; `hero.sword` tier 2 |
| Moonheart Blade | Placeholder tier label | HUD label exists for tier 3, but no confirmed acquisition or implemented upgrade path | Future design only; do not present as obtainable |
| Acorn Returning-boomerang | Ranged/utility secondary item | Found in meadow chest; B throws an acorn projectile in facing direction | Chest, projectile system, and enemy hit detection |
| Forest nuts | Currency/resource | Collected in meadow, awarded for defeating enemies and completing Pip's quest; spent on sword tempering | HUD counter and upgrade economy |
| Message parcels | Quest objects | Three collectible parcels for Pip's retrieval quest | Quest progress and reward trigger |

### 6.3 Upgrade design record

The following is the current prototype path, not a complete final equipment tree:
- Wooden Sword → Tempered Oakblade: Bramble tempers it for 8 forest nuts; player confirms the transaction; attack damage increases.
- Tempered Oakblade → further tier: not yet designed or implemented.
- Moonheart Blade: name currently appears in a HUD conditional, but its lore, stats, acquisition, and visual design are unconfirmed.

Future upgrade entries must document: base item, new item, unlock condition, materials/currency, player confirmation, changed behavior/stats, new access or puzzle interactions, visual/sprite IDs, and implementation/tests.

---

## 7. Environments, maps, and progression

### 7.1 Current prototype region — IMPLEMENTED PROTOTYPE

**Whispering Meadow** is the current starter test region. It contains:
- Grass and path tiles.
- Trees, shrubs, rocks, stumps, flowers, and a sign.
- Bramble and Pip.
- Lizard and beetle enemies.
- Forest-nut pickups and three message parcels.
- A chest that grants the acorn boomerang.

The current world is a small tile grid with camera following. Its procedural terrain and props are placeholders and do not meet the agreed final visual quality.

### 7.2 Future region planning — PROPOSED / NEEDS AGREEMENT

Plan regions around meaningful differences in ecology, inhabitants, traversal, hazards, enemy factions, dungeons, and equipment. Region names, order, map connections, and dungeon sequence remain open. No region should be treated as canon until it is agreed and recorded here.

### 7.3 Environment-to-gameplay links

Every environment asset should map to its gameplay role:
- Ground tiles: walkability and collision.
- Paths and bridges: route readability and navigation.
- Trees, rocks, buildings, and props: collision, cover, landmarks, secrets, or interaction as appropriate.
- Water, cliffs, dense foliage, and other terrain: traversal restrictions or item-gated routes where designed.
- Signs and landmarks: navigation and world storytelling.
- Chests and containers: item/reward placement and opening states.
- Foreground layers: depth and occlusion without hiding Knot or important gameplay feedback.

---

## 8. Audio, interface, and accessibility

### 8.1 Audio — CURRENT STATUS

The active pixel prototype currently exposes a sound toggle control, but the button only changes its displayed glyph; it is not yet a complete sound settings implementation. Music, sound effects, and area themes need a coherent original audio direction. No existing copyrighted game music should be copied.

### 8.2 Interface — IMPLEMENTED PROTOTYPE

The current browser shell includes:
- Title/start screen.
- Heart and forest-nut HUD.
- Current region label and weapon label.
- Toast notifications and dialogue panel.
- Pause and restart screens.
- Touch action buttons and virtual stick.

The interface is a prototype and should be restyled to match the final art direction. It should communicate health, currency, equipped items, quest progress, dialogue, and interaction prompts clearly at phone size.

### 8.3 Accessibility and device behavior

- Readable contrast and text at mobile sizes.
- Large touch targets with clear action labels.
- Keyboard controls on desktop.
- No page scrolling during gameplay.
- Pause and restart always available.
- Sound can be muted once audio is fully implemented.
- Avoid relying on color alone to communicate important states.

---

## 9. Technical implementation map

| Concern | Current file / element | Responsibility |
|---|---|---|
| Browser shell and screens | `index.html` | Canvas mount, title, HUD, menus, buttons, controls |
| Game loop and world state | `src/pixel-game.js` | Input, movement, rendering, combat, NPCs, quests, pickups, chest, HUD |
| Knot sprite loading | `assets/knot-sprites.svg` | Legacy Knot sheet, currently loaded as a 4×4 grid of 40px frames |
| Styling | `styles.css` | Responsive layout, game screen, HUD, buttons, touch controls |
| Offline cache | `service-worker.js` | PWA asset caching; bump cache version when relevant assets change |
| App metadata | `manifest.webmanifest` | Installable web app metadata |
| Render archive | `assets/rendered/` | Permanent generated/approved visual references |
| Design canon | `docs/GAME_BIBLE.md` | Agreed story, art, characters, gameplay, item progression, asset mappings |

### 9.1 Production asset integration rules

- Runtime code should load production sprite sheets and tilesets from explicit, documented paths.
- Keep asset IDs and frame-layout metadata in the design document or a machine-readable manifest when one is introduced.
- Do not draw finished characters with runtime primitive geometry. Temporary fallbacks must be clearly marked and must never be mistaken for approved art.
- Maintain consistent frame sizes, anchor points, direction order, and animation timing across character sheets.
- Ensure sprite loading failures do not silently make the player invisible. A visible loading/error state is required.
- Update the service-worker cache version when deployed assets change, and verify the browser actually receives the new asset.
- Validate that movement direction and sprite-facing direction match in all four directions.

---

## 10. Development decisions and quality gates

### 10.1 Recorded decisions — CANON

1. The playable hero is named **Knot**; Princess **Pikka** is the princess and rescue figure.
2. Knot retains the approved squirrel/Elvish design described in Section 3.1.
3. The game uses a polished, high-detail sprite-art direction based on the clean, clear Knot reference; the former SNES/16-bit style target is retired.
4. Friendly/hero-leaning characters generally draw from woodland mammals and birds; reptile and insect species are the principal antagonistic factions, with room for individual exceptions.
5. Every friendly or neutral talking NPC wears human-like attire suited to their role and surroundings.
6. Player-use equipment can be acquired and upgraded through game progression; upgrades should have meaningful gameplay effects.
7. The game is being developed as a responsive web app for iPhone, Android, and desktop browsers rather than relying on an unavailable local Xcode/iOS SDK build environment.
8. The repository's rendered imagery must be preserved under `assets/rendered/` and linked to the characters and game systems it represents.
9. Knot's signature tunic and pointed cap use a reddish copper palette, not green, to establish a more original visual identity.
10. Knot and Princess Pikka begin as strangers and first meet during Shannon's attack on Briarhaven without initially knowing each other's identities. Their cooperation begins through their actions; Pikka is an active participant, not a passive rescue objective.
11. Their first encounter ends with Pikka staying to help trapped residents while Knot chooses to rescue another endangered group. The passage collapses between them and Shannon's forces capture Pikka; the exact staging remains open.
12. During that encounter, Knot gives his real first name while Pikka uses the alias **Fern**; neither reveals titles or royal identity.
13. Pikka's royal role is grounded in caretaking and protection of the kingdom's residents and the Greenwood's living natural systems. She knows her duty to Heartroot, but the deeper nature of her lineage's connection is a forgotten mystery revealed through the adventure; that discovery is one key to the final harmony, alongside the contributions of Knot, Shannon, the guardians, and regional communities. Specific lore and abilities remain open.
14. Knot's hidden name symbolism is revealed only at the conclusion: an ancient guardian explains the tree, Pikka recognizes the connection to Knot, and the Greenwood's communities carry the meaning forward. The exact scene details remain open.
15. The tree in Knot's final name revelation is the Greenwood's oldest living tree, directly connected to Heartroot and a survivor of the Great Withering. Its exact name, appearance, location, and detailed history remain open.
16. The First Tree is magnificent and alive, visibly weathered by its long history, and bears a distinctive knot of twisted growth around an ancient wound. Exact visual details remain open.
17. The First Tree's guardian is its protector, caretaker, and deeply bonded living companion; their relationship predates the Great Withering. The guardian's identity and the exact nature of the bond remain open.
18. The First Tree's guardian is a unique ancient being, neither ordinary animal nor tree, with a recognizable woodland identity. Its specific design and abilities remain open.
19. The First Tree's guardian is gentle and patient in ordinary moments, mysterious and measured when speaking of the past, and formidable when protecting the tree. Detailed mannerisms and voice remain open.
20. The guardian speaks aloud in ordinary interactions and can also communicate through the First Tree and, in deeper moments, the Heartroot. Exact mechanics and limitations remain open.
21. The guardian's visual direction combines graceful elegance, ancient living organic details, quiet majesty, and vitality; its exact design and final artwork remain open.
22. The guardian normally has a larger-than-life but approachable presence, can become smaller for close interaction, and can reveal a much greater presence when protecting the First Tree. Exact mechanics and limits remain open.
23. The guardian has an original fused natural identity, combining coherent animal, plant, and ancient woodland influences into a distinctive being that is neither an ordinary animal nor a conventional humanoid tree. Specific influences and final design remain open.
24. The guardian's eyes are warm, compassionate, and expressive in ordinary moments; subtly luminous when connected to the First Tree; and intensely powerful when defending it. The exact eye design, color, light behavior, and animation remain open.
25. The guardian's voice is warm and approachable in ordinary conversation, deep and resonant when sharing ancient history, and powerful and commanding when protecting the First Tree. The exact vocal qualities, cadence, and sound design remain open.
26. The guardian moves gracefully and fluidly in ordinary moments, slowly and deliberately when conveying ancient wisdom, and with surprising agility when protecting the First Tree. Exact gait, posture, mechanics, and animation remain open.
27. The guardian's bond with the First Tree is expressed through physical affection and tending, intuitive awareness of the tree's needs and changes, and meaningful ancient care rituals. These express companionship and stewardship, not ownership or control; exact gestures, perception, and rituals remain open.
28. The First Tree responds through subtle natural movement in everyday moments, visible signs of recognition during meaningful interactions, and restrained Heartroot resonance during ancient or emotional moments. It remains a living tree, not a human-like character; exact visual language and triggers remain open.
29. Everyone can notice the First Tree's ordinary physical responses; the guardian understands its deeper expressions intuitively; Pikka gradually learns to understand more as her forgotten Heartroot connection unfolds. Others may witness deeper resonance without interpreting it. Pikka's understanding is not control, and exact stages and presentation remain open.
30. Pikka's approved rescue solution uses the abandoned waterway structure to reveal a natural passage; local builders and waterway keepers restore enough flow to make it safe; the royal symbol marks part of the mechanism, which Pikka cannot fully activate yet. The rescue succeeds through cooperation, and the larger mechanism and lineage mystery remain unresolved.
31. When Pikka reaches the isolated residents, she discovers they have protected an object connected to the old waterway and that one resident is still missing. She coordinates the residents' safe return while arranging a search. The object adds a clue, not a complete explanation; its identity and the missing resident's circumstances remain open.
32. The missing resident went deeper into the passage to protect another section of the waterway, noticed an unexplained sound or light seemingly connected to the protected object, and has not returned. Their safety is unknown. Pikka organizes a search while the signal's source and meaning remain unresolved.
33. Pikka finds the missing resident alive near a dormant ancient mechanism. When the community's protected object is brought near it, the mechanism responds subtly, producing the signal. This establishes a connection among the object, waterway, and mechanism but does not reveal the mechanism's purpose or give Pikka control over it.
34. The mechanism's first response combines three restrained effects: its ancient markings briefly glow and illuminate nearby roots; a small amount of water moves through a previously dry channel; and Pikka senses a fleeting, unfamiliar impression from the past. The effects are partial clues, not a complete memory, restoration, or grant of control over Heartroot.
35. Pikka's fleeting impression contains overlapping fragments of the ancient First Tree, several guardians gathered around it in apparent distress or disagreement, and an indistinct royal figure beside the mechanism bearing a symbol she recognizes. She senses grief and urgency but cannot identify the figure, understand the guardians' dispute, or reconstruct the past. The impression is fragmentary, not a complete or infallible historical record.
36. After Pikka's impression, the First Tree's guardian recognizes that the experience is significant, shows quiet concern, and gently asks what Pikka saw and understood. The guardian deliberately withholds the full explanation, preserving Pikka's agency and the unresolved mystery. Exact dialogue and behavior remain open.
37. When asked, Pikka describes all three fragments but hesitates when recounting the indistinct royal figure. She admits its symbol feels strangely familiar without knowing why. The guardian listens but neither confirms nor denies her suspicion or explains the symbol. Exact dialogue and reactions remain open.
38. When Pikka mentions the familiar symbol, the guardian briefly stills, gently asks whether she has seen it elsewhere, and becomes quietly thoughtful. The guardian does not explain the symbol or reveal what the reaction means. The precise gesture, dialogue, and underlying memory remain open.
39. Pikka initially asks what the guardian knows about the symbol and why it reacted. Sensing the guardian's reluctance, she explains that the symbol feels personal and may connect to her family. She agrees to investigate it herself but makes clear she intends to return to the subject. Exact dialogue and staging remain open.
40. The guardian offers Pikka three complementary paths toward understanding the familiar royal symbol: a limited historical clue without revealing its full royal significance; research through forgotten royal archives and traditions; and continued observation and gradual learning from the First Tree. These paths combine history, research, and Pikka's growing connection with the tree. The exact clue, records, research sequence, and learning practices remain open.
41. The guardian's approved limited historical clue establishes that the familiar symbol predates Briarhaven as the royal capital, was associated with an agreement between royal ancestors and the ancient guardians, and appears in forgotten regions beyond the capital. The guardian does not reveal the agreement's terms, why it was abandoned or forgotten, or the symbol's full significance to Pikka. Exact symbol design and historical details remain open.
42. Pikka's approved response to the clue combines personal determination to uncover her family's history, an intention to investigate forgotten regions where the symbol appears, and growing concern that the ancient agreement may help explain the suffering of communities beyond Briarhaven. She sees the investigation as both personal and part of her responsibility to the Greenwood. Exact dialogue, destination, and discoveries remain open.
43. Pikka's approved investigative path combines three sources throughout the adventure: surviving royal archives and traditions; evidence and living community memory in a forgotten region beyond Briarhaven; and continued gradual learning from the First Tree. She compares sources rather than treating any single account as complete or unquestionable. The first archive, first region, specific evidence, and order of discoveries remain open.
44. Pikka's first royal archive discoveries combine three clues: fragments of the original agreement are missing; the official account describes it as fair and voluntary while older notes suggest disagreement and unequal consequences; and an ancestor is linked to a royal responsibility absent from modern tradition. These clues invite comparison and further investigation but do not establish who removed the material, the agreement's full terms, the ancestor's exact role, or why the responsibility was forgotten.
45. The ancestor's forgotten responsibility combined stewardship and diplomacy: helping ensure the Heartroot's benefits and burdens were considered across Greenwood communities, and maintaining agreements and trust among the royal family, ancient guardians, and regional communities. It was a duty of service, not ownership or command of Heartroot. An ancient title, office, or ceremony may have represented the role, but its exact form, authority, and disappearance remain open.
46. Pikka responds to the discovery with a combination of sadness that the tradition and relationship were lost, suspicion and questions about why the responsibility disappeared, and determination to recover its purpose without blindly restoring the old arrangement. She seeks a more honest and equitable relationship among the royal family, guardians, and regional communities. Her suspicions are questions, not proof of her family's guilt or of any particular historical culprit.
47. Pikka investigates her suspicions discreetly, then seeks and compares perspectives from ancient guardians and forgotten-region communities with the surviving royal records. Only after gathering stronger evidence does she challenge the accepted history before the royal court. Suspicion remains distinct from proof; outside perspectives are essential but are also compared rather than treated as automatically complete or infallible. The first community, consulted guardians, specific evidence, court participants, and confrontation scene remain open.
48. Pikka's first outside contact is a regional leader whose community suffered under the old arrangement. She listens directly to people living with its consequences before seeking further explanations from the ancient guardians. The leader's testimony is a vital perspective, not a complete or automatically infallible account; Pikka will compare it with other evidence. The leader's identity, community, specific grievances, and testimony remain open.
49. The regional leader initially responds with guarded distrust, seeing Pikka as a representative of the royal family and its history. The leader nevertheless speaks openly about the community's suffering. Cooperation develops gradually as Pikka listens without defensiveness, acknowledges the harm, and takes the community's concerns seriously. Her royal identity does not confer automatic trust; one conversation does not erase longstanding grievances. Exact dialogue, grievances, practical cooperation, and the pace of trust remain open.

### 10.2 Rejected direction / quality lessons

- The earlier low-poly/primitive 3D appearance did not meet the agreed visual target.
- Runtime-drawn geometric approximations and simple procedural scenery are not acceptable substitutes for cohesive, authored pixel art.
- A successful deployment or JavaScript validation does not prove that the game looks correct or works correctly on a user's iPhone.
- Do not claim an asset is approved, polished, or production-ready without review.
- Do not make repeated cache/version changes and call them a visual improvement if the actual artwork has not changed meaningfully.

### 10.3 Definition of done for art milestones

Before integrating a major visual set:
1. Save the original render(s) in `assets/rendered/`.
2. Assign asset IDs and record their intended use.
3. Check character identity, silhouette, clothing, palette, scale, and consistency against canon.
4. Check every sprite frame, direction, transparency, cell alignment, and animation sequence.
5. Review the asset at actual game display size, not only enlarged.
6. Confirm the artwork is cohesive across hero, NPCs, enemies, environment, and items.
7. Mark approved assets and link them to runtime files.
8. Only then integrate and deploy; after deployment, test on an actual phone.

### 10.4 Definition of done for gameplay milestones

- State the expected player-visible behavior.
- Implement one bounded feature at a time.
- Test keyboard and touch controls.
- Test normal, edge, and failure states.
- Confirm UI and gameplay state remain synchronized.
- Check that existing features still work.
- Verify the deployed build and distinguish automated checks from real-device testing.

---

## 11. Open decisions register

These are deliberately unresolved. They are not assumptions:
- What exactly happened to Princess Pikka, and what does she do during the story?
- Who or what is Shannon, what motivates Shannon, and what is Shannon's connection to Pikka?
- What are the names, themes, order, and map connections of the major regions and dungeons?
- What is the supporting cast beyond Bramble and Pip?
- What are the full combat, magic, traversal, puzzle, and boss systems?
- What are the final equipment tiers and upgrade materials beyond the first sword tempering?
- What is the final visual design of Princess Pikka, Shannon, Bramble, Pip, and the first enemy roster?
- What is the final production sprite scale, frame dimensions, and animation frame rate?
- What is the final soundtrack and sound-effects plan?

## 2.15 The complication during the channel repair — CANON DIRECTION

The first limited repair uncovers a complication that links local work to the wider waterway system:

- Shifting, weakened ground exposes an old obstruction in the channel. Its appearance suggests deliberate placement, but its age, purpose, and authorship are not established.
- A cautious, limited release reveals that the branch remains connected to another community's water supply. Any change in flow may affect downstream residents.
- The team does not proceed blindly. It must secure the unstable area and assess downstream consequences before making a change that could reduce another community's water access.

This discovery does not prove that the obstruction caused the regional imbalance or identify who installed it. The next repair method and the obstruction's function remain open pending further story decisions.


## 2.16 Responding responsibly to the obstruction — CANON DIRECTION

The team adopts a cautious response to the obstruction and the newly recognized downstream connection:

- Residents and waterway specialists secure the shifting ground and establish a safe working area.
- Specialists examine and document the obstruction in place without moving it. Its function, age, and authorship remain unknown.
- A small group contacts the connected downstream community to learn about the condition of its water supply and any changes residents have noticed.
- The team delays substantial flow changes until it better understands the likely consequences for both communities.

Pikka supports the pause: a local repair must not quietly transfer the hardship to another community. The obstruction remains evidence to investigate, not something to remove without understanding its role. Specific findings, contact arrangements, and the downstream community's response remain open.


## 2.17 Choosing the downstream contact team — CANON DIRECTION

A trusted local representative with practical knowledge of the waterways travels with a waterway specialist to contact the connected downstream community. Pikka remains at the current site to coordinate residents, oversee the local response, and continue the investigation of the obstruction.

**Knot is the main playable hero and the player's central adventure perspective.** Story events, exploration, and the primary gameplay journey must remain centered on Knot. Pikka is a major, active story character with independent agency and consequential actions, but her parallel investigations and decisions must not displace Knot as the primary playable protagonist. Pikka's off-screen or parallel actions may shape the world and story, while the player experiences the main adventure through Knot. The exact playable sequence through which Knot encounters or participates in the downstream-community thread remains open for future design.


## 2.18 Knot's work during the downstream contact — CANON DIRECTION

While the trusted local representative and waterway specialist contact the downstream community, Knot helps residents restore neglected local protections and explores accessible sections of the damaged waterway. These complementary activities reveal how the community once managed its water and expose environmental hazards, forgotten infrastructure, and clues that may help explain the obstruction.

This sequence is part of Knot's playable adventure and is experienced through his exploration and interactions. Restoring local protections provides practical knowledge of the community's former water-management practices; waterway exploration provides physical evidence and context. The obstruction remains undisturbed, and its age, function, authorship, and purpose remain unresolved until supported by further evidence. Pikka stays to coordinate residents and the local response. The exact route, repairs, hazards, discoveries, and downstream contact findings remain open for future design.


## 2.19 Knot's discoveries in the damaged waterway — CANON DIRECTION

Knot's exploration reveals three complementary forms of evidence: old maintenance infrastructure (tools, repair marks, and stations) that shows the waterway was once carefully maintained; a forgotten branch or passage that connects the local channel to a wider ancient network; and construction marks and materials around the obstruction that specialists can examine. Together, these discoveries reward exploration and show how local maintenance related to the larger system.

The evidence does not yet establish how the wider branches were operated, who installed the obstruction, when it was placed, or what purpose it served. Knot discovers the clues through the player's exploration and interactions. Residents and specialists may help interpret them, but the obstruction remains undisturbed while the site is protected and downstream consequences are considered. Exact locations, visual details, route, materials, and later conclusions remain open for future design.


## 2.20 Discoveries along the forgotten network branch — CANON DIRECTION

Knot finds three connected clues along the forgotten branch: a partially collapsed passage, with indications that some infrastructure may remain intact beyond the unsafe section; an old control station whose surviving features suggest it regulated water distribution between multiple communities; and signs of more recent activity, such as disturbed material or marks newer than the original construction.

These discoveries raise, but do not answer, whether the branch was abandoned, periodically maintained, or deliberately altered. The collapse is not proof of sabotage, and the newer traces do not identify who visited, when, or with what intent. Knot discovers the clues through exploration and observation. Residents and specialists may assess the passage and help interpret the station, but the team avoids operating unfamiliar controls or making substantial flow changes until the site and downstream effects are understood. Exact designs, dates, identities, and conclusions remain open for future design.


## 2.21 Investigating the old control station — CANON DIRECTION

Knot investigates the old control station by carefully examining its construction, mechanisms, markings, and symbols without activating unfamiliar controls; consulting local residents about inherited stories, maintenance practices, and warnings; and comparing the station's physical features with the nearby obstruction and previously discovered maintenance infrastructure.

These three approaches may establish that the station was part of a shared water-management arrangement serving multiple communities. They do not yet reveal its exact operating method, original settings, maintenance history, who may have altered it, or what happened to the wider arrangement. Community recollections can differ and remain partial. Knot and the player connect the clues through exploration and conversation, with residents and specialists contributing perspectives. The site remains protected, and any later mechanism test must account for instability and downstream effects. Specific controls and definitive historical conclusions remain open for future design.


## 2.22 What the control station's markings reveal — CANON DIRECTION

The station's markings provide three complementary clues: a partial distribution map identifying multiple communities and waterway branches; repeated maintenance symbols suggesting that different communities or groups cared for different sections; and an incomplete warning that changing the flow or isolating a branch could endanger other parts of the network.

Together, these clues indicate a water-management system dependent on cooperation and shared responsibility. They do not establish that the arrangement was fair in practice, that all communities had equal influence, or that responsibilities were consistently honored. Missing and damaged markings prevent a complete reconstruction. Knot discovers and compares the evidence as the player's central investigator, with residents and specialists offering perspectives rather than a definitive explanation. The markings are not permission to operate unfamiliar controls or change water flow before downstream consequences are understood.


## 2.23 What the station's warning reveals — CANON DIRECTION

The station's surviving warning connects three consequences of disrupting the waterway network: physical instability in connected channels and infrastructure; natural imbalance affecting springs, soil, and the wider Heartroot; and unequal consequences when a decision benefits one community while depriving another. It suggests that the ancient system was intended to prevent local decisions from endangering the wider network.

The warning does not explain exactly how those safeguards operated, who enforced them, how communities participated, or why the protections failed. It is evidence that the wider risks were recognized, not proof that the old arrangement was fair or consistently effective. Knot compares the warning with the partial map, maintenance symbols, obstruction, and physical evidence along the branch. No unfamiliar control should be operated and no substantial water-flow change should be made before downstream effects are understood.


## 2.24 What Knot discovers about the station's safeguards — CANON DIRECTION

Knot finds traces of three complementary safeguards associated with the old control station. Physical components suggest limits or interlocks against sudden or excessive changes to water distribution. Symbols and paired controls suggest that consequential changes may once have required participation or authorization from representatives of multiple communities. Living Heartroot indicators appear to have provided natural feedback about instability in the wider network.

Together, these clues suggest that the system balanced technical limits, shared responsibility, and the health of a living network. They do not establish how any safeguard worked in detail, whether every community had a meaningful voice, whether the safeguards were effective in practice, or how they became damaged or ineffective. Knot discovers and compares the traces through player-centered exploration. He does not activate unfamiliar controls or bypass incomplete safeguards while the passage and downstream waterways may remain unstable.


## 2.25 Evidence that safeguards were deliberately bypassed — CANON DIRECTION

Knot finds physical evidence that at least some control-station safeguards were deliberately bypassed or altered, with traces distinguishable from ordinary wear or gradual environmental deterioration. The exact physical form of the evidence remains open. This establishes possible human intervention but does not identify who made the changes, when, or why.

Possible explanations remain open: an attempt to redirect water, an effort to respond to an urgent repair or crisis, or another purpose not yet understood. The evidence alone is not proof of malicious intent, sabotage, or responsibility for the region's suffering. Knot documents and compares the altered components but does not reverse them, reconnect them, or activate the station. The player discovers the evidence through Knot's exploration; specialists may assess the physical changes without supplying an unsupported conclusion about motive or authorship. Downstream effects and site stability remain concerns.


## 2.26 What the bypassed safeguards reveal together — CANON DIRECTION

Knot finds three connected signs of alteration at the old control station: a redirected water channel, a disabled component associated with limiting substantial distribution changes, and a bypassed component associated with shared community authorization. Together, they suggest that a significant water-distribution change may have been made possible without the station's normal combination of technical limits and shared approval.

The evidence does not establish that the alterations occurred together, were made by the same person or group, or were intended to cause harm. A response to an urgent water crisis, an effort to favor a route or community, or another explanation remain possible. The clues do not yet identify who benefited or suffered, whether authorization was sought by another means, or whether the alterations caused or responded to the wider imbalance.

Knot documents and compares the clues but does not reconnect the channel, re-engage the limiter, complete the authorization mechanism, or activate the station. The player investigates through Knot; no character supplies a definitive answer about authorship or motive. Sequence, date, purpose, beneficiaries, and consequences remain unresolved.


## 2.27 What Knot discovers about the timing of the alterations — CANON DIRECTION

The apparent alterations to the control station were not necessarily made in one operation. The earliest visible modification appears consistent with an emergency intervention, possibly intended to change water routing or station controls in response to an urgent situation. The evidence does not identify the emergency, the people involved, whether the action was authorized, or whether it succeeded.

Other changes appear to be later. They may have expanded the first intervention, adapted it to new conditions, attempted to correct an earlier problem, or introduced further risks. The redirected channel, disabled limiter, and bypassed authorization component cannot yet be assigned to one event, person, or motive. The possibility that an initial attempt to help was followed by changes with different effects complicates the evidence without excusing harm or proving malicious intent.

Knot documents and compares the apparent layers with maintenance marks, the partial map, local accounts, and connected infrastructure. He does not restore an earlier configuration or activate the station. The player investigates through Knot's exploration. The original emergency, exact sequence and dates, people, motives, and consequences remain unresolved.


## 2.28 What Knot discovers about the original emergency — CANON DIRECTION

The earliest alteration to the station may have been prompted by an interconnected emergency: a failing spring was threatening the water supply of a nearby community, while signs around the connected root and waterway system suggest a wider natural imbalance in the Heartroot. The evidence does not establish the spring's exact cause of failure, the community's identity, or the precise mechanism of the Heartroot deterioration.

The first intervention may have been an attempt to prevent a local water crisis from becoming catastrophic. This makes its motivation potentially understandable without proving that it was authorized, effective, proportionate, or fair to other communities. It remains unknown whether the intervention restored the spring, protected the threatened settlement, shifted scarcity elsewhere, or worsened the wider imbalance. The original emergency does not explain every later alteration or the Great Withering by itself.

Knot compares and records the partial evidence without activating the station or recreating the intervention. The player investigates through Knot's exploration, assembling a history from incomplete clues. The community's identity, original decision-makers, causes, effectiveness, fairness, and consequences remain unresolved.


## 2.29 What happened after the original emergency intervention — CANON DIRECTION

The original intervention appears to have initially succeeded in preventing the threatened community's water crisis from becoming catastrophic. It is not yet known whether the failing spring recovered or the community was protected through temporary redirection from elsewhere in the network.

The changed distribution appears to have reduced water reaching at least one other region. The evidence does not yet identify that region, quantify the loss, or establish whether the original decision-makers understood the trade-off. Later modifications appear to have attempted to manage, preserve, or correct the consequences of the first change, but their individual purposes remain unknown. These efforts did not resolve the underlying natural imbalance: the Heartroot continued to deteriorate, and the temporary solution became entangled with the wider failure.

The original intervention may have prevented immediate suffering while creating or worsening hardship elsewhere. This is neither a simple heroic nor villainous account, and later actions remain accountable for their consequences. The sequence contributes to the larger crisis but does not by itself explain the Great Withering or every regional harm.

Knot reconstructs the layered consequences through comparison and exploration but does not restore the old routing or repeat the intervention. The affected region, scale and duration of shortages, decision-makers' knowledge, purposes of later changes, and precise causal relationship to the Great Withering remain unresolved.


## 2.30 How later generations responded to the growing problem — CANON DIRECTION

Later generations made repeated, varied attempts to manage the increasingly difficult water system. Some tried to correct the original intervention and restore earlier routes, but incomplete knowledge, damaged infrastructure, and poorly understood safeguards limited their efforts. Others preserved parts of the altered arrangement because abruptly reversing it could deprive communities that had come to depend on the redirected supply. Leaders and communities also made local changes in response to competing urgent needs; some relieved shortages locally while shifting pressure or deprivation elsewhere.

Over time, practical knowledge of the original network, its safeguards, and shared responsibilities was lost or fragmented. Disagreement over water distribution and maintenance costs deepened, unresolved grievances weakened trust, and repeated modifications made the system harder to understand, coordinate, and repair. This was not one continuous plan or proof that every decision was equally harmful. Some actions may have protected lives under difficult conditions; others may have deepened unfairness or concealed the problem. Each remains subject to examination in context and by its consequences. The accumulated history contributes to the crisis but does not replace the natural imbalance behind the Great Withering.

Knot reconstructs this generational history through physical evidence, partial records, and potentially conflicting community accounts. He remains the central investigator and does not activate the station or attempt an improvised restoration. Specific generations, decisions, distribution changes, and degrees of knowledge or responsibility remain unresolved.


## 2.31 Different regional outcomes as water access declined — CANON DIRECTION

The decline in water access affected communities differently according to local conditions, remaining infrastructure, knowledge, and capacity to adapt:

- Some settlements were eventually abandoned when dependable water became unavailable or remaining became too difficult or dangerous. Their traces may include empty homes, overgrown fields, and neglected infrastructure; individual histories need not share one cause or timeline.
- Other communities survived by developing or expanding alternatives such as local wells, reservoirs, and smaller independent systems. These provided some resilience but could require difficult maintenance, offer limited capacity, and increase isolation from the shared network.
- Many communities lost shared channels, maintenance arrangements, and agreements that had helped protect their land and distribute responsibility. The loss of these protections could compound water shortages and land deterioration even where some local supply remained.

These outcomes left distinct and sometimes conflicting regional memories: displacement and loss, ingenuity and self-reliance, or the failure of shared stewardship and the unequal consequences of its disappearance. Those memories shape present-day mistrust and differing priorities about whether and how the old network should be rebuilt. No single account represents every region.

Knot encounters these histories through exploration, local people, and preserved physical evidence. The game should portray regional variation rather than treating every forgotten community as interchangeable. Pikka's wider investigation may connect local experiences to lost agreements and protections, while Knot remains the central playable perspective. Specific community identities, locations, timelines, departure causes, and local technologies remain unresolved.


## 2.32 How communities remember the old water arrangement — CANON DIRECTION

The old water arrangement survives in different and sometimes conflicting regional memories. No single account represents its full history:

- Some communities remember reliable water, productive land, exchange, and cooperation as a lost era of shared prosperity. Their traditions may idealize the arrangement or minimize the inequalities and sacrifices that accompanied it.
- Other communities remember unfair distribution, neglect, displacement, and vulnerable regions bearing costs for better-served or more influential places. Their accounts emphasize exploitation and promises that were not honored.
- Still others preserve conflicting traditions, records, and testimony. They recognize that the arrangement enabled genuine cooperation and real benefits while also acknowledging that its structure and later operation caused serious harm.

These perspectives may coexist within one region or family. Local experience, incomplete records, inherited grievances, and later needs shape what is remembered. A community's account is meaningful evidence of what its people experienced and remember, but it is not automatically a complete explanation of the network, every historical decision, or the Great Withering.

Knot encounters these perspectives through exploration, artifacts, local histories, and conversations. The player compares evidence, considers what each account explains or omits, and recognizes uncertainty. Pikka's investigation can connect regional memories with royal records, guardian knowledge, and lost shared agreements without treating any source as infallible. Knot remains the central playable perspective and investigator.

Specific traditions, communities, surviving records, and the prevalence of each perspective remain unresolved. No community should be reduced to one opinion, and no group's memory should be treated as inherently truthful or false.

## 2.33 Knot's investigation across records, memories, and physical evidence — CANON DIRECTION

Knot investigates the forgotten history through three complementary evidence sources as part of his central adventure:

- **Written records:** journals, inscriptions, damaged documents, and maintenance notes can preserve details but may be incomplete, altered, biased, or difficult to interpret.
- **Living memories:** descendants and present-day residents provide family accounts, regional traditions, inherited warnings, and personal interpretations. They reveal lived consequences while reflecting the limits and changes of memory across generations.
- **Physical discoveries:** abandoned settlements, channels, wells, reservoirs, repairs, and damaged infrastructure provide material clues. Their condition and construction can support or challenge other accounts, but may allow more than one explanation.

Knot compares these sources rather than treating any one as automatically authoritative. Sometimes they reinforce one another; sometimes they conflict or leave gaps. A contradiction alone does not prove deception. Records may be incomplete or altered, memories may change over generations, and physical evidence may support multiple interpretations.

Historical investigation is an active gameplay activity: exploration uncovers material clues, conversations reveal lived perspectives, and records help the player compare claims, dates, and responsibilities. The player should be able to distinguish direct observations from remembered or recorded claims and from interpretations. Knot remains the main playable hero and central investigator. Pikka's parallel research may connect discoveries to royal archives and guardian knowledge without displacing Knot's adventure perspective.

Specific documents, speakers, locations, evidence puzzles, and discovery order remain open. No source is infallible, and the story preserves uncertainty where evidence does not justify a definitive conclusion.

## 2.34 How Knot uses evidence during investigation — CANON DIRECTION

Knot's investigation combines three complementary gameplay functions:

- **Journal and collection:** Knot maintains a journal organizing discovered records, important conversations, physical clues, and unresolved questions. Players can revisit information and notice relationships without the journal deciding every interpretation for them.
- **Environmental deduction:** Players compare clues, inspect the world, and recognize patterns themselves. Careful observation and reasoning are rewarded; the game does not automatically announce the solution to every mystery.
- **Quest-driven investigation:** Evidence creates practical leads and can unlock new locations, conversations, objectives, or opportunities to investigate. Discoveries move the adventure forward and give players meaningful reasons to follow clues.

Together, these functions make investigation useful and accessible while preserving the player's role in making connections. Guidance may clarify what remains worth pursuing, but should not silently solve the central deduction or present uncertain interpretations as established facts. Knot remains the main playable hero and the player's central adventure perspective.

The exact journal interface, clue-linking rules, hint structure, quest triggers, and degree of player-directed deduction remain open. This decision establishes the combined design direction, not a completed implementation or finalized interface.

## 12. Change log and agreement record

| Version | Date | Change |
|---|---|---|
| 1.0 | 2026-12-08 | Initial repository canon: recorded established character and faction rules, story anchors, visual direction, current prototype systems, equipment progression, technical file connections, asset archive policy, and unresolved decisions. |
| 1.1 | 2026-12-08 | Agreed Knot's signature tunic and pointed cap change from green to reddish copper; preserved the former green sprite sheet as a superseded archive version and updated the current prototype sheet and character canon. |
| 1.2 | 2026-12-08 | Replaced the SNES/16-bit visual target with a polished, high-detail sprite-art direction based on the clean, clear Knot reference render. This is the quality standard for all characters, environments, items, effects, and UI. |
| 1.3 | 2026-12-08 | Recorded the expanded Knot animation concept sheet as ART-KNOT-003, including its intended animation groups and requirement to preserve source art before deriving engine assets. Archived the original PNG in the user's ChatGPT Library; repository binary upload is still outstanding. |
| 1.4 | 2026-12-08 | Added approved Great Withering, Ancient Order, guardian fate/nature/sacrifice, and Shannon-background story directions; unapproved specifics remain proposed. |
| 1.5 | 2026-12-08 | Recorded the approved combined Heartroot resolution: ecological restoration, a shared regional agreement, and transformation of the network to prevent recurrence of the old injustice. Specific mechanisms and ending details remain open. |
| 1.6 | 2026-12-08 | Recorded Knot and Pikka's approved relationship premise: strangers who first meet during the Briarhaven attack without initially knowing each other's identities; both actively contribute to the encounter. |
| 1.7 | 2026-12-08 | Recorded the approved combined separation beat: Pikka stays to help trapped residents, Knot chooses to save other villagers, and the collapsing passage separates them before Shannon's forces capture Pikka. |
| 1.8 | 2026-12-08 | Recorded the approved concealed-name decision: Knot shares his real first name; Pikka uses an alias and conceals her royal identity. |
| 1.9 | 2026-12-08 | Recorded Fern as Pikka's chosen alias and the approved stewardship theme: her royal responsibility is to protect the kingdom's residents and the Greenwood's living natural systems. |
| 2.0 | 2026-12-08 | Recorded the approved combination of known royal stewardship and a deeper, initially unknown royal connection to Heartroot. Pikka's gradual discovery is one key to the final harmony, alongside Knot, Shannon, the guardians, and regional communities. Specific lore and abilities remain open. |
| 2.1 | 2026-12-08 | Recorded the approved hidden symbolism of Knot's name: a tree knot represents growth, survival, and resilience despite appearing like a flaw or scar. Its deeper meaning is revealed only at the conclusion and connects Knot's earned strength to the tree nourished by Heartroot. |
| 2.2 | 2026-12-08 | Recorded the approved combined reveal: an ancient guardian explains the tree's significance, Pikka recognizes its connection to Knot, and the Greenwood's communities carry the symbolism forward. Final scene details remain open. |
| 2.3 | 2026-12-08 | Defined the ancient tree in Knot's final revelation as the Greenwood's oldest living tree, directly connected to Heartroot and a survivor of the Great Withering. Exact name and scene details remain open. |
| 2.4 | 2026-12-08 | Recorded the approved First Tree visual direction: magnificent and alive, weathered by history, with a distinctive knot formed by twisted growth around an ancient wound. Detailed visual design remains open. |
| 2.5 | 2026-12-08 | Recorded the approved First Tree guardian relationship: protector, caretaker, and living companion whose bond predates the Great Withering. The guardian's identity and precise bond remain open. |
| 2.6 | 2026-12-08 | Defined the First Tree guardian's nature as a unique ancient being, neither ordinary animal nor tree, with a recognizable woodland identity. Specific design and abilities remain open. |
| 2.7 | 2026-12-08 | Recorded the approved First Tree guardian personality: gentle and patient, mysterious when discussing the past, and formidable when protecting the tree. Specific voice and mannerisms remain open. |
| 2.8 | 2026-12-08 | Recorded the guardian's approved communication approach: spoken conversation plus deeper communication through the First Tree and Heartroot. Exact mechanics and limitations remain open. |
| 2.9 | 2026-12-08 | Recorded the guardian's approved visual direction: graceful, ancient and organic, majestic, and visibly alive, with a distinctive silhouette. Exact character design remains open. |
| 3.0 | 2026-12-08 | Recorded the guardian's approved variable scale: normally larger than life, able to become smaller for close interaction, and able to reveal a greater presence when protecting the First Tree. Exact mechanics and limits remain open. |
| 3.1 | 2026-12-08 | Recorded the guardian's approved original-fusion identity: a coherent, distinctive blend of animal, plant, and ancient woodland influences, without reducing it to an ordinary species or conventional humanoid tree. Specific features and final artwork remain open. |
| 3.2 | 2026-12-08 | Recorded the guardian's approved eye-expression direction: warm and compassionate normally, subtly luminous through its connection to the First Tree, and intensely powerful when defending it. Exact eye design and effects remain open. |
| 3.3 | 2026-12-08 | Recorded the guardian's approved voice direction: warm and approachable in ordinary conversation, deep and resonant when sharing ancient history, and powerful and commanding when protecting the First Tree. Exact vocal qualities and sound design remain open. |
| 3.4 | 2026-12-08 | Recorded the guardian's approved movement direction: graceful and flowing normally, deliberate when conveying ancient wisdom, and surprisingly agile when protecting the First Tree. Exact body mechanics and animation remain open. |
| 3.5 | 2026-12-08 | Recorded the guardian's approved relationship expression: physical affection and care, intuitive awareness, and ancient tending rituals, without ownership or control. Exact gestures and practices remain open. |
| 3.6 | 2026-12-08 | Recorded the First Tree's approved response language: subtle natural movement, visible recognition, and restrained Heartroot resonance. Exact presentation and triggers remain open. |
| 3.7 | 2026-12-08 | Recorded who can perceive and understand the First Tree's responses: ordinary signs are visible to all, the guardian understands intuitively, and Pikka's deeper understanding grows gradually through her Heartroot connection. |
| 3.8 | 2026-12-08 | Recorded how Pikka's deeper understanding first emerges: subtle signs in quiet moments, clearer recognition through emotional connection, and a first unmistakable expression when the First Tree is endangered. This is discovery, not sudden power or control; specific scenes and abilities remain open. |
| 3.9 | 2026-12-08 | Defined the approved first unmistakable connection: Pikka senses the First Tree's danger, responds instinctively from compassion, and receives a brief impression of its ancient past. The memory remains fragmentary; no sudden mastery, full heritage reveal, or new gameplay power is implied. |
| 4.0 | 2026-12-08 | Recorded the approved fragments in Pikka's first ancient memory: the First Tree during the Great Withering, the guardians' disagreement, and an unidentified royal figure. The memory remains incomplete and does not imply ownership of Heartroot or inherited powers. |
| 4.1 | 2026-12-08 | Recorded the approved ending of Pikka's first memory: impressions fade, the guardian gently helps her return, and the First Tree offers a final restrained sign of recognition. The scene confirms significance without explaining the mystery or granting control. |
| 4.2 | 2026-12-08 | Recorded the guardian's approved response after Pikka's first connection: gentle reassurance followed by a cryptic acknowledgment of the First Tree's forgotten memories. Exact dialogue remains open; the guardian does not explain Pikka's lineage or the full Heartroot mystery. |
| 4.3 | 2026-12-08 | Recorded Pikka's approved reaction: initial overwhelm, questions once grounded, and a self-directed determination to uncover the truth when the guardian cannot give a complete answer. |
| 4.4 | 2026-12-08 | Recorded Pikka's approved first steps: she asks the guardian for help understanding the First Tree, is directed toward forgotten royal records, and responds to an urgent need among Greenwood communities before she can investigate fully. |
| 4.5 | 2026-12-08 | Recorded the approved local emergency: a sustaining stream dries, weakened ground contributes to a passage collapse, and residents are trapped or isolated. The event demonstrates the Great Withering's gradual impact on ordinary communities. |
| 4.6 | 2026-12-08 | Recorded Pikka's approved rescue approach: she organizes the community, works with builders and waterway keepers to assess the danger, and explores an alternate route when the direct passage is unsafe. |
| 4.7 | 2026-12-08 | Recorded the approved alternate-route clues: an abandoned waterway structure, evidence of guardian involvement, and a forgotten royal symbol. Their combined significance is suggested but not explained. |
| 4.8 | 2026-12-08 | Recorded Pikka's approved combined rescue solution: the abandoned structure reveals a natural passage, waterway specialists restore enough flow to stabilize it, and the royal symbol marks part of the mechanism without allowing Pikka to activate it fully. The rescue depends on cooperation; the wider Heartroot mystery remains unresolved. |
| 4.9 | 2026-12-09 | Recorded the approved next rescue beat: Pikka reaches the residents, discovers their protected waterway-related object and a missing community member, and coordinates evacuation alongside a search. The object remains a clue, not an explanation. |
| 5.0 | 2026-12-09 | Recorded the approved missing-resident mystery: the resident went deeper to protect another waterway section, encountered an unexplained sound or light seemingly connected to the protected object, and has not returned. Pikka organizes a search; the signal remains unexplained. |
| 5.1 | 2026-12-09 | Recorded the approved discovery: Pikka finds the missing resident alive near a dormant ancient mechanism; the protected object prompts a subtle response that produces the signal, while the mechanism's purpose remains unknown. |
| 5.2 | 2026-12-09 | Recorded the approved combined first response of the dormant mechanism: brief illumination of ancient markings and nearby roots, a small water movement through a dry channel, and a fleeting impression sensed by Pikka. The effects remain subtle and unexplained. |
| 5.3 | 2026-12-09 | Recorded Pikka's approved impression fragments: the ancient First Tree, guardians gathered in apparent distress or disagreement, and an indistinct royal figure bearing a recognizable symbol. Pikka senses grief and urgency but receives no definitive answers. |
| 5.4 | 2026-12-09 | Recorded the approved guardian reaction to Pikka's impression: recognition, quiet concern, gentle questioning, and deliberate restraint from revealing the full truth. Exact dialogue and behavior remain open. |
| 5.5 | 2026-12-09 | Recorded Pikka's approved disclosure: she describes all three fragments, hesitates over the royal figure, admits the symbol feels familiar, and receives no confirmation or denial from the guardian. Exact dialogue and reactions remain open. |
| 5.6 | 2026-12-09 | Recorded the approved guardian reaction to the familiar royal symbol: a brief stillness, a gentle question, and quiet thoughtfulness without explanation. The cause and exact expression remain open. |
| 5.7 | 2026-12-09 | Recorded Pikka's approved response to the guardian's reluctance: direct questions, a personal explanation of the symbol's possible family connection, and a self-directed investigation with the intention to revisit the subject. Exact dialogue remains open. |
| 5.8 | 2026-12-09 | Recorded the guardian's approved three-part guidance for Pikka: a limited historical clue, research in forgotten royal records and traditions, and continued learning from the First Tree. Exact details remain open. |
| 5.9 | 2026-12-09 | Recorded the approved historical clue: the royal symbol predates Briarhaven, marked an agreement with the ancient guardians, and appears in forgotten regions beyond the capital. The agreement's terms and later history remain unresolved. |
| 6.0 | 2026-12-09 | Recorded Pikka's approved combined response: investigate her family's history, pursue evidence in forgotten regions, and understand whether the ancient agreement is connected to the Greenwood's wider suffering. Exact next steps remain open. |
| 6.1 | 2026-12-09 | Recorded Pikka's approved combined investigative path: royal records, comparison with evidence and community memory in a forgotten region, and continued learning from the First Tree. Specific locations, sources, and discovery order remain open. |
| 7.0 | 2026-12-09 | Recorded Pikka's approved combined archive discovery: missing agreement material, contradictions between official and older accounts, and an ancestor associated with a forgotten royal responsibility. Specific identities, motives, and historical terms remain unresolved. |
| 7.1 | 2026-12-09 | Recorded the approved combined nature of the ancestor's lost responsibility: shared-system stewardship and diplomacy among the royal family, guardians, and regional communities. Exact title, ceremony, duties, authority, and historical disappearance remain unresolved. |
| 7.2 | 2026-12-09 | Recorded Pikka's approved emotional response to the forgotten duty: grief over its loss, questions about why it disappeared, and resolve to renew its purpose in a fairer relationship rather than recreate the old system. |
| 7.3 | 2026-12-09 | Recorded Pikka's approved evidence-led approach: discreet investigation, comparison with guardian and forgotten-region perspectives, and a later challenge to the royal court when evidence is stronger. Specific sources and confrontation details remain open. |
| 7.4 | 2026-12-09 | Recorded Pikka's approved first outside contact: a regional leader from a community harmed by the old arrangement, whose perspective Pikka hears before seeking further historical explanations. Specific identity, community, and testimony remain unresolved. |
| 7.5 | 2026-12-09 | Recorded the approved regional leader response: guarded distrust, candid testimony about community suffering, and gradual cooperation earned through Pikka's listening and actions. Exact grievances and trust-building events remain unresolved. |
| 7.6 | 2026-12-09 | Recorded the approved interconnected regional consequences of the forgotten arrangement: water deprivation, land deterioration, and abandonment of old protections. Exact historical mechanisms and local testimony remain unresolved. |
| 7.7 | 2026-12-09 | Recorded the approved shared waterway discovery: a regional distribution network suffered gradual natural failure and apparent uneven redirection; chronology, intent, and responsibility remain unresolved. |
| 7.8 | 2026-12-09 | Recorded the approved waterway mechanism and connected regional gates, plus evidence of later alterations; authorship, timing, and intent remain unresolved. |
| 7.9 | 2026-12-09 | Recorded the approved partial waterway activation: former route briefly revealed, limited historical clue exposed, and temporary instability contained through community cooperation. |
| 7.10 | 2026-12-09 | Recorded the approved partial map, shared-responsibility inscription, and warning about wider consequences of disturbing the water network. |
| 7.11 | 2026-12-09 | Recorded the shared interpretation of the clues: Pikka recognizes royal responsibility, the regional leader identifies lived community consequences and questions fairness, and the guardian recognizes the ancient agreement without explaining it fully. |
| 7.12 | 2026-12-09 | Recorded the approved disagreement over the old agreement: preserve shared-stewardship ideals, reject an uncritical return to an unjust system, and acknowledge the original design was contested. |
| 7.13 | 2026-12-09 | Recorded the regional leader's physical evidence: abandoned homes, damaged farmland, and neglected water channels, confronting Pikka with visible consequences without establishing every historical cause or responsibility. |
| 7.14 | 2026-12-09 | Recorded Pikka's response: acknowledge a possible family-history connection without assuming the full truth, listen to present community needs, and offer practical help without premature promises. |
| 7.15 | 2026-12-09 | Recorded the community's approved request: restore immediate water access, investigate the wider network, and rebuild local protections in partnership with residents. |
| 7.16 | 2026-12-09 | Recorded Pikka's coordinated response: organize residents, have waterway specialists assess the damaged channel, and begin a safe, limited repair while the wider investigation continues. |
| 7.17 | 2026-12-09 | Recorded the approved combined complication: shifting ground exposes an unexplained obstruction, and a cautious release reveals a connection to another community's water supply; safety and downstream effects must be assessed before proceeding. |
| 7.18 | 2026-12-09 | Recorded the approved cautious response: secure the site, inspect the obstruction without moving it, contact the downstream community, and delay substantial flow changes until consequences for both communities are understood. |
| 7.19 | 2026-12-09 | Recorded the trusted local representative and waterway specialist as the downstream contact team while Pikka coordinates locally; reaffirmed Knot as the main playable hero and central adventure perspective. |
| 7.20 | 2026-12-09 | Recorded Knot's approved combined activity during the downstream contact: restore local protections and explore the damaged waterway, uncovering community water-management practices, hazards, forgotten infrastructure, and clues while keeping the main playable journey centered on Knot. Pikka continues coordinating locally. |
| 7.21 | 2026-12-09 | Recorded Knot's approved combined discoveries in the damaged waterway: old maintenance infrastructure, a forgotten branch in the wider network, and construction clues around the obstruction. Their meaning remains incomplete, and the discoveries are experienced through Knot's exploration. |
| 7.22 | 2026-12-09 | Recorded Knot's approved combined discoveries along the forgotten branch: a partially collapsed passage with possible intact infrastructure beyond, an old water-distribution control station, and signs of later activity. Abandonment, maintenance, alteration, timing, and responsibility remain unresolved. |
| 7.23 | 2026-12-09 | Recorded Knot's approved combined investigation of the old control station: careful examination without activation, consultation with local residents, and comparison with the obstruction and maintenance infrastructure. A shared water-management arrangement is suggested, while its operation and history remain unresolved. |
| 7.24 | 2026-12-09 | Recorded the approved combined interpretation of the control station's markings: a partial multi-community distribution map, shared maintenance symbols, and a warning about changes to water flow or isolated branches. Missing information leaves operation and fairness unresolved. |
| 7.25 | 2026-12-09 | Recorded the approved combined interpretation of the station warning: physical instability, natural imbalance, and unequal consequences between communities are connected risks. The surviving wording suggests safeguards against local decisions endangering the wider network, while their exact operation, enforcement, and failure remain unresolved. |
| 7.26 | 2026-12-09 | Recorded Knot's approved combined discovery of physical, community, and natural safeguards associated with the control station. The traces suggest a balance of technical limits, shared responsibility, and Heartroot health; exact operation, historical effectiveness, and later failure remain unresolved. |
| 7.27 | 2026-12-09 | Recorded Knot's approved discovery of apparent deliberate bypassing or alteration of station safeguards. Human intervention is suggested, but author, timing, motive, and causal role remain unresolved; Knot documents the evidence without reversing or activating the station. |
| 7.28 | 2026-12-09 | Recorded Knot's approved combined discovery of a redirected channel, disabled safety limiter, and bypassed community-authorization component. These suggest a substantial distribution change may have been enabled without normal safeguards; sequence, authorship, motive, beneficiaries, and causal consequences remain unresolved. |
| 7.29 | 2026-12-09 | Recorded the approved layered chronology: an apparent early emergency intervention followed by later alterations that may have expanded, adapted, corrected, or complicated it. The emergency, people, sequence, motives, and consequences remain unresolved. |
| 7.30 | 2026-12-09 | Recorded the approved interconnected original emergency: a failing spring, a community facing water deprivation, and a deteriorating Heartroot connection may have prompted the first intervention. Its authorship, authorization, effectiveness, fairness, and consequences remain unresolved. |
| 7.31 | 2026-12-09 | Recorded the approved outcome of the original intervention: initial temporary success in protecting the threatened community, uneven water distribution that appears to have harmed another region, later modifications attempting to manage or correct the consequences, and continued Heartroot deterioration. Specific communities, knowledge, motives, and causal details remain unresolved. |
| 7.32 | 2026-12-09 | Recorded the approved generational response: repeated attempts to correct the original intervention, preserve essential supplies, and respond to competing community needs produced mixed local outcomes. Knowledge was lost, inequalities and grievances accumulated, trust deteriorated, and the network became harder to repair; specific generations, decisions, and responsibility remain unresolved. |
| 7.33 | 2026-12-09 | Recorded the approved varied regional outcomes of declining water access: some settlements were abandoned, others survived through alternative local systems but became more isolated, and many communities lost shared infrastructure and protections. Distinct regional memories and priorities persist; specific places, timelines, and causes remain unresolved. |
| 7.34 | 2026-12-09 | Recorded the approved diversity of regional memories of the old water arrangement: some communities romanticize shared prosperity, others condemn exploitation and unequal burdens, and others preserve conflicting accounts that recognize both benefits and harms. No single perspective or source provides the whole history. |
| 7.35 | 2026-12-09 | Recorded Knot's approved three-source investigation: compare written records, living memories, and physical discoveries; allow sources to reinforce or contradict one another; and treat contradictions as reasons to investigate rather than automatic proof of deception. Historical discovery remains integrated with Knot's central gameplay journey. |
## 2.35 Knot's journal and player-connected evidence — CANON DIRECTION

Knot's journal automatically organizes discoveries and provides concise summaries, while players manually connect clues, records, and conversations to develop their own theories. The journal keeps discoveries accessible without requiring players to write every note themselves, but it does not decide what the evidence means. It should distinguish observations and source claims from uncertain interpretations, and must not present an unproven theory as fact. Knot remains the main playable hero and central adventure perspective.

The precise summary presentation, evidence-linking interaction, and recording of player connections remain open. This is a canon design direction, not a completed implementation or finalized interface.


## 2.36 Progressive, multi-source hints for evidence investigation — CANON DIRECTION

When players need help connecting evidence, the game can provide optional, progressively clearer hints through environmental cues (visual details, sounds, and character reactions), journal guidance (unresolved questions and evidence worth reviewing), and conversations with companions or knowledgeable characters. These channels should guide attention and offer plausible perspectives rather than automatically solve the mystery. Support may become clearer when players continue to struggle or actively seek help, but should preserve the opportunity to make the final connection independently. Knot remains the main playable hero and central investigator; other characters can contribute knowledge without taking over his adventure.

Exact hint tiers, triggers, timing, accessibility options, and explicitness remain open. This is a canon design direction, not a completed system or implementation.

| 7.36 | 2026-12-09 | Recorded the approved combined evidence gameplay: a journal organizes discoveries, environmental deduction rewards player observation, and evidence unlocks further locations, conversations, and objectives. Guidance should support without automatically solving mysteries; exact interface and mechanics remain open. |
| 7.37 | 2026-12-09 | Recorded the approved journal approach: automatic organization and concise summaries paired with player-created connections among clues, records, and conversations. The journal preserves uncertainty and does not present unproven theories as facts; exact interface and mechanics remain open. |

## 2.37 Revisitable case histories in Knot's journal — CANON DIRECTION

Knot's journal preserves completed investigations as revisitable case histories. Each history can retain discovered clues, records, physical evidence, important conversations, player-created evidence connections, conclusions or theories reached at the time, and unresolved questions. Players can return to earlier cases when new discoveries change the picture, review previous connections, and reconsider their conclusions. The journal should distinguish observed evidence, source claims, and player interpretations rather than treating an earlier theory as permanently established. Knot remains the main playable hero and central investigator.

The exact case-history layout, display of revised interpretations, and support for multiple competing conclusions remain open. This is an approved design direction, not a completed implementation.

| 7.38 | 2026-12-09 | Recorded the approved combined hint approach: environmental cues, journal guidance, and optional character conversations provide progressively clearer support while preserving player-led deduction. Exact tiers, triggers, and implementation remain open. |

## 2.38 One evolving working theory for the central mystery — CANON DIRECTION

Players maintain one primary, evolving working theory as Knot investigates the central mystery. They can refine, qualify, or replace this working explanation as new evidence emerges, rather than managing several formal competing theories. The journal distinguishes direct observations, claims from sources, player interpretations, and unanswered questions; a working theory is never automatically presented as established truth. Earlier case histories preserve the evidence connections and conclusions reached at the time, so players can revisit the development of their understanding. Knot remains the main playable hero and central investigator.

The exact editing interaction, display of revisions, and detail of any version history remain open. This is an approved design direction, not a completed implementation.

| 7.39 | 2026-12-09 | Recorded the approved revisitable case-history approach: preserve evidence, player-created connections, conclusions, and unresolved questions; allow players to reconsider earlier interpretations when new discoveries emerge. Exact presentation and implementation remain open. |

## 2.39 Definitive central revelation — CANON DIRECTION

The central mystery ultimately resolves to one definitive, understandable truth. The player's investigation builds toward a clear revelation that establishes what truly happened, rather than leaving the fundamental explanation open to interpretation or presenting mutually exclusive answers as equally valid. The revelation should coherently explain the accumulated clues and their relationship to the ancient water arrangement, Heartroot's deterioration, and the Great Withering. The exact final facts, sequence, and ending presentation remain to be developed. Individual motives, incomplete memories, disputed testimony, and secondary historical details may retain uncertainty, but that uncertainty must not undermine the clarity of the central truth.

| 7.40 | 2026-12-09 | Recorded the approved single evolving working theory: players develop and revise one primary explanation as evidence changes, while the journal distinguishes observations, source claims, interpretations, and unanswered questions. Earlier case histories preserve investigative progress; exact interface remains open. |

## 2.40 The final revelation and Knot's personal significance — CANON DIRECTION

The final revelation connects Knot's understanding of his name, his relationship with Pikka, and his place in the Greenwood's future. At the conclusion, his name is recognized as a symbol of resilience, survival, and growth: like a knot in a tree, something that may look like a defect or scar can also mark endurance and continued life. Pikka recognizes the meaning through their shared journey and Knot's choices. Knot's significance comes from his actions, relationships, and resilience, not prophecy, secret destiny, or being a chosen one. The name's deeper meaning remains unnoticed and unspoken by all characters, including Knot, until the conclusion. Knot remains the main playable hero; Pikka's recognition adds emotional meaning without displacing his agency.

The exact scene, wording, and staging remain open. This is an approved thematic direction, not a finalized ending sequence.

| 7.41 | 2026-12-09 | Recorded the approved definitive central revelation: the main mystery resolves to one clear, established truth, supported by the investigation and connected to the ancient water arrangement, Heartroot's deterioration, and the Great Withering. Secondary motives and details may remain uncertain; the exact revelation remains to be developed. |
| 7.42 | 2026-12-09 | Recorded the approved convergence of the final revelation with Knot's identity, relationship with Pikka, and place in the Greenwood's future. Knot's name becomes a concluding symbol of resilience and growth, recognized only at the end; this is earned meaning, not prophecy or chosen-one destiny. |


## 2.42 Pikka's reasons for waiting to share her recognition — CANON DIRECTION

Pikka waits for three connected reasons. She respects Knot's independence and wants him to discover the meaning of his own worth rather than have it assigned to him. She worries that telling him too soon could turn the symbolism into an expectation or burden. The realization also affects her personally, and she needs time to understand what it means to her and to their relationship before speaking. Her silence is care and respect, not a test or contrived secret. When she finally shares her understanding, the moment should express trust and emotional honesty; Knot still makes the connection himself. Exact dialogue and staging remain open.

## 2.41 Staged recognition of Knot's name symbolism — CANON DIRECTION

The name symbolism is recognized in three stages. First, the Guardian of the First Tree explains that a tree knot can mark injury or scarring while also representing endurance and continued growth, without connecting the lesson to Knot. Later, Pikka privately recognizes the parallel with Knot's journey but does not reveal it prematurely. During the final revelation, Pikka shares her understanding and Knot makes the personal connection himself. The realization belongs to Knot; neither the Guardian nor Pikka assigns him an identity or destiny. The teaching should feel like natural knowledge about the First Tree rather than an obvious riddle. Exact dialogue, placement, and staging remain open.

| 7.43 | 2026-12-09 | Recorded the approved staged recognition of Knot's name symbolism: the Guardian teaches the meaning of tree knots without identifying Knot; Pikka privately recognizes the parallel and waits; Knot understands the personal meaning himself during the final revelation. |
| 7.44 | 2026-12-09 | Recorded the approved emotional reasons for Pikka's silence: respect for Knot's independence, concern about imposing expectations, and her need to understand the personal meaning before sharing it. |


## 2.43 Knot's understated emotional response to the meaning of his name — CANON DIRECTION

When Pikka finally shares her understanding, Knot first uses a little modest humor to ease the emotional tension, perhaps joking about how unimpressive or ordinary his name once seemed. The humor gives way to a sincere realization: the tree-knot symbolism reflects endurance, survival, and continued growth through the life he has lived. Knot remains understated and emotionally honest; he does not become boastful, claim a grand destiny, or suddenly see himself as a different person. Pikka shares her understanding, but Knot makes the personal connection himself. The exact joke, dialogue, gestures, and staging remain open.

| 7.45 | 2026-12-09 | Recorded the approved emotional response for Knot's name revelation: gentle humor gives way to sincere, understated recognition of resilience and growth, without boastfulness or a sudden grandiose identity. |


## 2.44 Private realization and shared legacy of Knot's name — CANON DIRECTION

Knot's final realization begins privately between him and Pikka, with the Guardian of the First Tree nearby as a quiet witness rather than the speaker or center of attention. This protects the intimacy of Knot's understated, humorous-then-sincere response and ensures that he makes the personal connection himself. The wider community learns the meaning afterward. The symbolism may then become part of the Greenwood's shared understanding of resilience, survival, and renewal, without turning Knot into a chosen one, public monument, or person whose worth depends on admiration. The exact staging and how the community learns remain open.

| 7.46 | 2026-12-09 | Recorded the approved intimate-to-communal structure for Knot's name revelation: Knot and Pikka share the realization privately with the Guardian nearby; the Greenwood's wider community learns the symbolism afterward and carries it forward as a shared symbol of resilience and renewal. |


## 2.45 Pikka shares the meaning with the Greenwood — CANON DIRECTION

After Knot's private realization, Pikka later shares the lesson with the Greenwood at a community gathering. She tells a personal story about what Knot's journey has taught her, connecting his choices and endurance to the symbolism of a tree knot: survival and continued growth after hardship. She speaks from personal knowledge, not as an official royal proclamation. The gathering allows the community to carry the lesson forward without turning Knot into a chosen one, requiring him to address the crowd, or making his worth depend on public admiration. The exact gathering, wording, and response remain open.

| 7.47 | 2026-12-09 | Recorded the approved community revelation: Pikka shares a personal account of what Knot's journey taught her at a later gathering, helping the Greenwood understand tree-knot symbolism as resilience and renewal without making Knot perform or accept a public heroic role. |


## 2.46 The Greenwood responds through shared stories and renewal — CANON DIRECTION

The community responds to Pikka's story in three stages: first quiet reflection, then residents sharing personal experiences of hardship and perseverance, and finally a shared act of planting or nurturing a tree. The residents' stories make the lesson collective rather than allowing Knot's journey to overshadow theirs. The tree symbolizes the Greenwood's shared commitment to healing, growth, and renewal; it is not a monument to Knot or a public coronation. Knot is not required to speak or accept recognition. Exact location, species, participants, and staging remain open.

| 7.48 | 2026-12-09 | Recorded the approved community response: quiet reflection, personal stories of perseverance, and a shared tree-planting or nurturing act symbolizing collective renewal rather than a monument to Knot. |


## 2.47 The community's renewal tree — CANON DIRECTION

The community's shared act of renewal takes the form of planting a **native tree chosen by the residents**, grown from a **seed connected to the First Tree**, in soil renewed by the restored waterway. The three elements are intentional and complementary: residents exercise local choice and stewardship; the seed carries a living connection to Greenwood's oldest history and the origin of the Heartroot; and the renewed soil makes the planting a consequence and symbol of the land's recovery.

The tree is a shared commitment to Greenwood's future, not a monument to Knot, a royal emblem, or a replacement for the First Tree. Its meaning depends on the community's continued care as well as the planting itself. The exact native species, seed-gathering details, location, and staging remain open.

| 7.49 | 2026-12-09 | Recorded the approved community renewal tree: a native species chosen by residents, grown from a seed connected to the First Tree, and planted in soil renewed by the restored waterway. The act joins local stewardship, ancient living history, and the land's recovery; exact species and staging remain open. |


## 2.48 The seed passes from the Guardian to the community — CANON DIRECTION

The seed connected to the First Tree is entrusted to the community through a deliberate chain of trust. The **Guardian personally entrusts the seed to Pikka**. Pikka then brings it to the residents, presenting it as something entrusted to her care rather than as royal property or an order. The **community chooses to accept and plant the seed together**, making the act and its ongoing stewardship their own.

Knot's discoveries and actions help make the restoration possible, and he remains the main playable hero and central adventuring perspective. However, the seed is not a prize awarded to Knot, and the planting is not a tribute to him. The Guardian's trust, Pikka's responsibility, and the residents' collective choice each have distinct meaning.

This direction complements the established renewal tree: a native species chosen by residents, grown from a seed connected to the First Tree, and planted in soil renewed by the restored waterway. Exact dialogue, the moment of entrusting, presentation, and staging remain open.

| 7.50 | 2026-12-09 | Recorded the approved passage of the First Tree's seed: the Guardian entrusts it to Pikka, Pikka brings it to the residents, and the community accepts and plants it together. Knot's discoveries and actions make the restoration possible without making the seed his prize or the tree a tribute to him. |


## 2.49 The seed represents possibility and shared responsibility — CANON DIRECTION

The Guardian's handoff of the First Tree's seed to Pikka is quiet and personal rather than ceremonial. As the seed is offered, the First Tree responds subtly: a gentle pulse through its roots briefly connects the tree, Pikka, and the Heartroot. This response conveys a living connection, not a magical guarantee or an instant solution.

The Guardian explains that the seed cannot promise a better future or prevent hardship by itself. Its future depends on the choices, cooperation, and continued care of the community that receives it. The gift is an expression of trust in their capacity to nurture renewal, not certainty about the outcome.

This moment continues the approved chain: the Guardian entrusts the seed to Pikka, Pikka brings it to the residents, and the community chooses to plant and care for it together. Exact wording, visual effects, and staging remain open.

| 7.51 | 2026-12-09 | Recorded the approved seed-handoff moment: a quiet personal gesture from the Guardian, a subtle First Tree/Heartroot response, and an explanation that the seed offers possibility rather than a guaranteed solution; the community's choices and care determine its future. |


## 2.50 The community's informed acceptance of the seed — CANON DIRECTION

When Pikka presents the seed entrusted to her by the Guardian, the residents respond with gratitude but do not accept it automatically. They openly discuss concerns about depending on something connected to ancient powers, especially given the harm that can follow when powerful systems are trusted without sufficient understanding.

Pikka listens rather than persuading them. She does not invoke royal authority or the Guardian's standing to secure agreement. The residents ultimately choose together to accept the seed and take responsibility for planting and nurturing it. They understand that it offers possibility, not certainty, and that its future depends on their choices and continued care.

This makes the community an active decision-maker. Greenwood's renewal rests on informed cooperation and shared stewardship, not blind faith in ancient powers, royal authority, or a magical object. Exact dialogue, participants, concerns, and staging remain open.

| 7.52 | 2026-12-09 | Recorded the approved community response to the seed: gratitude followed by open discussion of concerns about ancient powers; Pikka listens without persuasion; residents collectively choose to accept and care for it, understanding that renewal depends on their own stewardship. |


## 2.51 Preparing, planting, and tending the renewal tree — CANON DIRECTION

After collectively accepting the seed, the residents carry their decision forward through three connected responsibilities: they **prepare the renewed soil together**, **plant the seed as a community**, and **commit to tending the tree across generations**. The preparation reflects local knowledge and active care for the land; the planting is a shared act rather than the achievement of one person; and the continuing commitment ensures that stewardship extends beyond the ceremony and the current generation.

The native tree, chosen by the residents and grown from a seed connected to the First Tree, is planted in soil renewed by the restored waterway. Its growth is not guaranteed by the seed or by the return of water alone. The community's continued cooperation and care give the planting its future meaning.

This completes the approved chain of shared responsibility: the Guardian entrusts the seed to Pikka, Pikka brings it to the residents, the residents choose to accept it, and the community prepares, plants, and tends it together. Exact preparation methods, tending arrangements, participants, and staging remain open.

| 7.53 | 2026-12-09 | Recorded the approved community planting progression: residents prepare the renewed soil together, plant the First Tree's seed as a community, and establish shared care across generations. The planting is a beginning whose success depends on continued stewardship. |


## 2.52 The renewal tree's shared meaning — CANON DIRECTION

The growing community tree carries three connected meanings:

1. **Hope after hardship:** Its growth visibly represents the possibility of renewal after loss and damage, without promising that hardship can never return.
2. **Shared responsibility:** It reminds the residents that Greenwood's future depends on cooperation and continuing care. Its protection is a communal commitment, not the duty or achievement of one hero, ruler, guardian, or household.
3. **Connection across generations:** As a seed connected to the First Tree, it links the First Tree and ancient guardians with the present community and those who will inherit Greenwood in the future.

The meanings reinforce one another: hope inspires the community, stewardship makes that hope active, and the living connection across time gives the responsibility continuity. The tree's meaning can deepen as it grows and as residents care for it and pass on its story.

The tree remains a native species chosen by residents, grown from a seed connected to the First Tree, and planted in soil renewed by the restored waterway. It is not a monument to Knot, a royal emblem, or a replacement for the First Tree. Exact expressions, traditions, dialogue, and visual staging remain open.

| 7.54 | 2026-12-09 | Recorded the approved combined meaning of the renewal tree: hope after hardship, shared responsibility for Greenwood, and a living connection between the First Tree, guardians, present residents, and future generations. |

## 2.53 The renewal tree's growth reflects Greenwood's recovery — CANON DIRECTION

The renewal tree and its surroundings evolve over time through three connected forms of change:

1. **Visible tree growth:** The tree progresses through meaningful stages, from seedling to young tree and eventually toward maturity. Its development should be gradual and legible at important story milestones, not an instant magical transformation.
2. **Environmental recovery:** The surrounding soil, plants, wildlife, and restored waterway show gradual signs of healing. These changes express the wider recovery of the land; the single tree does not independently cure the Greenwood or replace the work of restoring its natural systems.
3. **Community stewardship:** Residents continue returning to tend the tree and gather around it. Responsibility and knowledge pass to younger generations, showing that the community's commitment extends beyond the original planting.

These elements should evolve together. The tree provides a visible passage-of-time marker, the environment demonstrates recovery beyond the planting site, and residents' ongoing care makes shared responsibility observable. Together they make the tree a living measure of Greenwood's gradual healing, while preserving the truth that renewal requires continued effort and does not guarantee freedom from future hardship.

Knot remains the main playable hero and central adventure perspective. The evolving tree and surrounding world may reflect progress across the adventure without shifting the game's central gameplay focus away from Knot.

The exact growth stages, timing, environmental details, wildlife changes, community scenes, and implementation of later time progression remain open. This is an approved narrative and presentation direction, not a completed gameplay or world-state feature.

| 7.55 | 2026-12-09 | Recorded the approved combined approach to showing the renewal tree over time: visible tree growth, gradual environmental recovery, and continuing community care passed across generations evolve together. |

## 2.54 The first sign of growth follows community care — CANON DIRECTION

Soon after planting, the community's first shared act of tending or protecting the seedling is followed by a modest but unmistakable sign of life. This gives residents early encouragement while connecting the tree's first visible development to their own care and cooperation.

The sign should be appropriate to a young planting—such as a fresh shoot or newly unfurled leaf—rather than an instant transformation or dramatic burst of magic. The exact visual form remains open. The narrative priority is the sequence: residents act together to nurture or protect the seedling, and the first visible sign of growth follows.

This moment expresses possibility, not certainty. It does not guarantee the tree's future or imply that the wider Greenwood has already healed. Continued growth still depends on ongoing stewardship, and the tree remains one part of the land's broader recovery.

The precise tending activity, participants, timing, and visual staging remain open. This is an approved narrative direction, not a completed gameplay feature.

| 7.56 | 2026-12-09 | Recorded the approved first-growth moment: a modest visible sign of life appears soon after planting, following an early shared act in which residents nurture or protect the seedling. |

## 2.55 The first growth's visual expression — CANON DIRECTION

The seedling's first visible growth combines three subtle details after the residents' shared act of care:

1. A fresh green shoot emerges from the soil.
2. A tiny leaf begins to unfold toward the light.
3. Nearby Heartroot roots give a gentle pulse, quietly acknowledging the seedling's new life and its connection to the living network.

The shoot and leaf are the tangible signs that the seedling has taken hold. The Heartroot response adds a sense of connection, but it remains restrained: it does not cause instant growth, guarantee the tree's future, or suggest that the wider Greenwood has already recovered. The moment should feel intimate and hopeful rather than like a dramatic display of power.

This follows the approved progression in which the community plants the seed, residents tend or protect it together, and the first modest sign of growth follows their care. Continued growth still depends on ongoing stewardship.

The precise visual design, duration, sound, and staging remain open. This is an approved narrative and visual direction, not an implemented effect.

| 7.57 | 2026-12-09 | Recorded the approved first-growth image: a fresh shoot emerges, a tiny leaf unfolds, and nearby Heartroot roots respond with a subtle pulse. |


## 2.56 A child resident witnesses the first growth — CANON DIRECTION

The first-growth moment is witnessed by a child resident while they are performing ordinary chores that help tend and restore the land. The child encounters the moment as part of everyday community life, not as the center of a formal ceremony or a specially appointed guardian of the seedling.

The child symbolizes the next generation and the hands that will care for Greenwood's future. Their presence links the young tree's first signs of life to the continued, practical work of stewardship that will be needed as the land recovers. The child represents that future responsibility; they are not solely responsible for the community's recovery, and the seedling's growth is not a guarantee that recovery is complete.

The scene should remain quiet and grounded: the child's ordinary care for the land creates a natural context for noticing the fresh shoot, unfolding leaf, and subtle Heartroot response established in the preceding decision. This reinforces that renewal is sustained through everyday actions across generations, not through a single magical event.

The child's identity, exact chore, dialogue, and staging remain open. This is an approved narrative direction, not a finalized character design or implemented scene.

| 7.58 | 2026-12-09 | Recorded the approved choice for a child resident doing everyday chores to tend the recovering land to witness the seedling's first growth, symbolizing the next generation's hands caring for Greenwood's future. |


## 2.57 The child's response to the first growth — CANON DIRECTION

The child resident responds to the seedling's first growth through a three-part sequence:

1. **Curiosity:** The child pauses their chores, kneels, and gently examines the tiny leaf as it begins to unfold.
2. **Care:** The child instinctively protects the fragile shoot from a nearby potential source of damage, taking care not to disturb it. The specific hazard and gesture are not yet defined.
3. **Shared excitement:** After ensuring the shoot is safe, the child excitedly calls nearby residents over to share the discovery.

This progression lets curiosity become practical care and then shared hope. The child's actions embody the next generation's willingness to look after Greenwood's future, while keeping responsibility communal: the child is not the seedling's only caretaker and is not charged with the land's recovery alone.

The moment should arise naturally during everyday chores, not as a formal ceremony. The fresh shoot, unfolding leaf, and subtle Heartroot pulse remain the established signs of first growth; the child's reaction does not turn the event into a dramatic magical transformation.

The exact hazard, protective gesture, identities of nearby residents, dialogue, and staging remain open. This is an approved narrative direction, not a finalized scene or implemented interaction.

| 7.59 | 2026-12-09 | Recorded the approved combined response: the child pauses to examine the new leaf, instinctively protects the fragile shoot, then excitedly shares the discovery with nearby residents. |


## 2.58 The child's discovery as the first game's ending — CANON DIRECTION

The child's discovery of the seedling's first growth is the intended emotional closing point for *The Legend of Pikka*. The story should end on the hope and wonder of renewal beginning, rather than extending the discovery into a large celebration or treating it as proof that Greenwood's recovery is complete.

The established moment remains grounded in everyday stewardship: a child resident doing chores notices the fresh shoot and unfolding leaf, gently examines it, instinctively protects it, and shares the discovery. The subtle Heartroot pulse quietly connects the seedling to the living network. The child's presence symbolizes the next generation and the hands that will care for Greenwood's future.

This provides closure to the first game's emotional journey while leaving the future open. The community has begun a path toward renewal, but continued care and further challenges remain. The ending may serve as a cliffhanger or starting point for a possible sequel, inviting curiosity about what happens next without requiring a sequel or establishing its story, antagonist, protagonist, or gameplay structure. Knot remains the main playable hero and central adventure perspective of the first game.

The precise final shot, timing of nearby residents' arrival, music, credits transition, and any post-credits scene remain open. This is an approved narrative ending direction, not a finalized cinematic or a commitment to a sequel.

| 7.60 | 2026-12-09 | Recorded the approved direction to close the first game on the child's discovery of the seedling's first growth, leaving a hopeful sense of wonder and a possible sequel hook without defining a sequel. |


## 2.59 The emotional destination of the ending — CANON DIRECTION

The final moments of the first game should balance three feelings:

1. **Peace:** Knot and Pikka's central journey reaches a meaningful resting point. The player should feel that an important part of the story has been completed, even though Greenwood's recovery remains ongoing.
2. **Wonder:** The subtle Heartroot pulse suggests that the living network and Greenwood still hold mysteries. This should create curiosity without introducing a sudden danger or cancelling the ending's emotional closure.
3. **Hope:** The child's care for the new shoot represents the next generation beginning to nurture Greenwood's future through ordinary, continued stewardship.

The combined emotional effect is completion with possibility: something important has been accomplished, and something beautiful has only begun. The ending's sequel potential should arise from this open future and lingering wonder, not from an abrupt threat or an unresolved immediate crisis.

The precise final image, camera movement, music, dialogue, and credits transition remain open. This is an approved emotional direction, not a finalized cinematic sequence or implemented ending.

| 7.61 | 2026-12-09 | Recorded the approved combined emotional goal for the ending: peace from the journey's conclusion, wonder from the Heartroot's subtle response, and hope through the child representing the future. |


## 2.60 The final scene focuses on the child, not the heroes — CANON DIRECTION

The final scene of *The Legend of Pikka* belongs entirely to the child resident and the newly growing seedling. Knot and Pikka do not appear in this closing moment, whether as observers or participants.

The child discovers the fresh shoot and unfolding leaf while doing ordinary chores that help tend the recovering land. They gently examine the growth, instinctively protect it, and share the discovery. The subtle Heartroot pulse remains a quiet sign of the seedling's connection to the living network. The child is the sole character focus of the final scene.

This shift in perspective lets the heroes' central journey reach a resting point while placing the final image in the hands of the next generation. Knot and Pikka have helped make renewal possible, but the future they helped protect belongs to those who will continue caring for Greenwood. The ending's established peace, wonder, and hope are expressed through the child's ordinary act of stewardship rather than through a final appearance or recognition of the heroes.

This does not change Knot's status as the main playable hero or Pikka's importance throughout the adventure. It defines only the final scene's focus. The transition into the scene, child's identity, exact composition, and credits treatment remain open. This is an approved narrative direction, not a finalized cinematic or implemented ending.

| 7.62 | 2026-12-09 | Recorded the approved choice to end with the child and seedling alone, without Knot or Pikka appearing in the final scene. |


## 2.61 The final image and fade — CANON DIRECTION

The final image combines three established elements:

1. **The leaf:** The seedling's tiny leaf catches the sunlight as it finishes unfolding toward the light.
2. **The Heartroot:** Nearby roots send one final gentle pulse through the earth. This is a quiet sign of connection, not a dramatic magical burst, a guarantee of recovery, or a complete explanation of the living network's remaining mysteries.
3. **The child's hands:** The child carefully shelters the young growth, protecting what has only just begun.

The screen then fades to black. The child and seedling remain the sole focus; Knot and Pikka do not appear in this final image. The composition expresses peace through stillness, wonder through the Heartroot's subtle response, and hope through the next generation's act of care.

The sequence should feel intimate and unhurried. The child does not control the Heartroot, and the image does not promise that the tree or Greenwood will recover without continued care. It closes the first game's central journey while leaving the future open.

Exact framing, duration, animation, sound, music, and credits transition remain open. This is an approved final-image direction, not a completed cinematic or implemented ending.

| 7.63 | 2026-12-09 | Recorded the approved final image: sunlight catches the unfolding leaf, the Heartroot gives one final gentle pulse, and the child shelters the seedling before the screen fades. |


## 2.62 Post-fade pause and credits transition — CANON DIRECTION

Following the final image and fade in section 2.61, gentle music continues over black for a brief pause. The pause allows the ending's final image to settle rather than cutting immediately to credits.

One short meaningful line then appears on the black screen before the credits begin. Its approved purpose is to echo the themes of renewal, shared care, and hope for the future. The exact sentence is not yet chosen and must not be treated as finalized dialogue or copy.

The wording, typography, display duration, fade behavior, music, and precise credits timing remain open. This is an approved narrative sequence, not a completed audiovisual sequence or implementation.

| 7.64 | 2026-12-09 | Recorded the approved post-fade sequence: a brief musical pause over black, one short thematic line, then the credits. |


## 2.63 The final written line — CANON DIRECTION

The short line displayed after the musical pause over black should be poetic but clear. Its central meaning is that small acts of care help the future take root. It should quietly reinforce hope, renewal, and shared stewardship without becoming a slogan, explaining the plot, or suggesting that the future is guaranteed without continued care.

The line should feel like a natural final thought after the child shelters the seedling: concise, emotionally resonant, and connected to the future that Greenwood's residents will nurture together. The exact sentence has not been chosen. Final wording, punctuation, typography, display duration, and visual treatment remain open.

| 7.65 | 2026-12-09 | Recorded the approved direction for the final written line: poetic but understandable, expressing hope through the idea that small acts of care help the future take root. |


## 2.64 The final line's audience and resonance — CANON DIRECTION

The final written line should resonate on two levels: universal enough for the player to carry as a personal reflection, and grounded in Greenwood's story and the next generation who will inherit and care for it. It should not address the player directly or issue an instruction. It should feel like a quiet truth that belongs both to this world and to the wider themes of renewal and shared stewardship.

The line's central meaning remains that small acts of care help the future take root. The child's protective gesture is the immediate image, while the community's ongoing care gives it generational meaning. The exact sentence and its visual treatment remain open.

| 7.66 | 2026-12-09 | Recorded the approved audience for the final line: universal enough to resonate personally with the player, while rooted in Greenwood and its next generation; reflective rather than directly addressed or instructive. |


## 2.65 Growth as the final line's metaphor — CANON DIRECTION

The final line should use the seedling's growth as a simple, memorable metaphor for how care, kindness, and shared effort shape the future. Its natural image should connect to the child sheltering the young plant while carrying a meaning that extends beyond the seedling: what comes next is shaped by what people choose to nurture together.

Keep the language clear, understated, and emotionally resonant—not ornate, preachy, or overly explanatory. It should not directly instruct the player or promise effortless recovery. The exact sentence and typography remain undecided.

| 7.67 | 2026-12-09 | Recorded the approved metaphor for the final line: use the seedling's growth to express how care, kindness, and shared effort shape the future, in simple and memorable language. |


## 2.66 Length and rhythm of the final line — CANON DIRECTION

The final written line should be one concise sentence, aiming for roughly 8–12 words. This is a flexible target, not a strict limit; natural rhythm, clarity, and emotional resonance take priority over an exact word count.

It should be brief enough to leave room for the music and final image to linger, while still expressing a complete thought. The line should retain its seedling-growth metaphor for how care, kindness, and shared effort shape the future. Avoid padding, ornate phrasing, or a slogan-like construction. The exact sentence remains undecided.

| 7.68 | 2026-12-09 | Recorded the approved length direction for the final line: approximately 8–12 words, with natural rhythm and emotional meaning taking priority over a strict count. |


## 2.67 Emotional destination of the final line — CANON DIRECTION

The final line should combine three quiet emotional notes:

1. **Tenderness:** Caring for something small and vulnerable matters.
2. **Hope:** Shared effort can help make the future brighter.
3. **Wonder:** A small beginning may grow into something no one can fully imagine.

Keep this feeling warm and understated, not grandiose, preachy, or an explicitly stated moral. Leave the player with tenderness, hope, and possibility; let the seedling, the child's protective hands, and the music carry much of the meaning.

The line remains one concise, poetic but understandable sentence, aiming for roughly 8–12 words and using growth as a metaphor for care and shared effort. Its exact wording remains undecided.

| 7.69 | 2026-12-09 | Recorded the approved emotional destination for the final line: tenderness toward small acts of care, hope through shared effort, and wonder at what a small beginning may become. |


## 2.68 The final line may imply what comes next — CANON DIRECTION

The final written line may use a natural image or expression such as **tomorrow**, **new beginnings**, or **what is yet to come**, rather than relying on the word *future* itself. The wording should feel organic and memorable after the image of the child sheltering the seedling.

The line may let the growth imagery imply what lies ahead, expressing possibility without spelling out the theme too directly. These examples are possible approaches, not mandatory wording.

The established constraints remain: one concise sentence aiming for roughly 8–12 words, with natural rhythm and clarity taking priority; poetic but understandable; warm, understated, tender, hopeful, and open to wonder; universal in resonance while rooted in Greenwood; and connected to care and shared effort. It should not address or instruct the player, become preachy or grandiose, or promise effortless recovery.

The exact sentence remains undecided. This is an approved language direction, not finalized copy or an implemented ending.

| 7.70 | 2026-12-09 | Recorded the approved direction that the final line may imply what comes next through a natural image such as tomorrow or new beginnings, rather than naming the future directly. |


## 2.69 Preferred candidate for the final line — WORKING DRAFT

The user's preferred candidate from the initial wording exploration is:

> Every new beginning grows from something we care for.

This nine-word sentence is the leading working draft. It connects the seedling's growth with care in a warm, simple way, without directly naming the future or explaining the theme. It fits the established length target and leaves the final image and music room to resonate.

**Status: PREFERRED / PROPOSED — NOT FINAL.** The sentence may still be refined. It is not locked final copy or an implemented ending until the user explicitly approves the exact wording.

| 7.71 | 2026-12-09 | Recorded candidate 7 as the preferred working draft for the final line; exact wording remains open for refinement and approval. |


## 2.70 Final ending line — APPROVED WORDING

The exact closing line appearing after the ending image fades to black and a brief musical pause is:

> Every new beginning grows from something we care for.

**Status: FINAL APPROVED WORDING.** Preserve this sentence exactly, including punctuation, in future story, script, localization-source, and presentation work unless the user explicitly changes it. It links the child's seedling with the care shared by Greenwood's residents, leaving a tender, hopeful thought without stating a moral or promising effortless recovery.

| 7.72 | 2026-12-09 | Approved the exact final closing line: “Every new beginning grows from something we care for.” |


## 2.71 Final closing-line presentation — CANON DIRECTION

After the brief musical pause on black, display the final approved sentence gently at the center of the screen:

> Every new beginning grows from something we care for.

The presentation combines a soft, elegant, timeless typeface with a tiny leaf motif. The motif should quietly connect the line to the seedling and Greenwood without distracting from the words. Keep the composition restrained and uncluttered; avoid dramatic glow, elaborate animation, or decorative effects that compete with the sentence. Let the words and music linger.

This establishes the approved visual direction, not exact font selection, leaf artwork, color values, fade timing, display duration, or implementation details. Those remain open for production.

| 7.73 | 2026-12-09 | Approved the final line's presentation: centered and gently appearing in a soft elegant typeface, accompanied by a tiny leaf motif; keep the black-screen treatment timeless and understated. |


## 2.72 The leaf's transition into the credits — CANON DIRECTION

Following the final line's quiet appearance on black, fade the sentence away while leaving the tiny leaf motif visible by itself for a brief moment. Then fade the leaf and bring in the credits. This small pause gives the motif a final symbolic beat, recalling the seedling, the community's shared care, and the hope entrusted to the next generation.

The transition should remain gentle and unhurried. Exact durations, fade curves, final leaf artwork, music timing, and credits layout are not yet specified and remain open for production.

| 7.74 | 2026-12-09 | Approved the credits transition: fade the sentence first, leave the tiny leaf briefly on black, then fade the leaf before the credits appear. |


## 2.73 Credits visual direction — CANON DIRECTION

Use a minimalist credits design with simple, elegant, readable text against dark backgrounds. Occasional tiny leaf details may carry the nature-inspired visual identity of the ending into the credits, but should remain subtle. Keep names clearly legible and visually dominant. Avoid busy woodland imagery, large illustrations, and decorative elements that distract from the credits.

This is an approved visual direction, not a finalized specification for typography, layout, credit order, background treatment, music, or timing. Those details remain open for production.

| 7.75 | 2026-12-09 | Approved minimalist credits: elegant readable text on dark backgrounds with occasional subtle leaf details; avoid busy backgrounds and large illustrations. |


## 2.74 Credits music — CANON DIRECTION

During the minimalist credits, the gentle ending music should gradually grow into a fuller, uplifting arrangement of *The Legend of Pikka*'s main theme. The familiar theme provides emotional resolution and a sense of hope earned through the journey. Develop the arrangement gradually; it should feel warm and expansive without becoming abruptly loud, bombastic, or conventionally triumphant. Preserve the tenderness established by the final image and closing line.

This establishes the musical direction only. Exact instrumentation, arrangement, tempo, duration, transition point, and ending cadence remain open for composition and production.

| 7.76 | 2026-12-09 | Approved credits music to gradually develop from the gentle ending music into a fuller, uplifting arrangement of the main theme, warm and hopeful rather than bombastic. |


## 2.75 Musical conclusion of the credits — CANON DIRECTION

The credits music should conclude with the fuller main-theme arrangement reaching a warm, satisfying resolution. Follow it with one soft sustained note that lingers briefly before fading into silence. This gives the adventure a clear sense of completion while preserving a final moment of wonder and reflection. The music should not cut off abruptly or end with an excessively grand flourish.

The exact note, harmony, instrumentation, sustain duration, fade curve, and synchronization with the final credit remain open for composition and production.

| 7.77 | 2026-12-09 | Approved credits music to resolve warmly on the main theme, then leave one soft lingering note before fading into silence. |


## 2.76 Return after the credits — CANON DIRECTION

When the credits have ended and the final sustained musical note has faded into silence, return directly to the main title screen. There is no post-credits scene or additional story reveal. The child's discovery, the final approved sentence, and the credits together provide the complete emotional conclusion of *The Legend of Pikka*.

The exact transition, title-screen menu state, and any music behavior after returning to the title screen remain separate production details and are not established here.

| 7.78 | 2026-12-09 | Approved a direct return to the main title screen after the credits and final note fade, with no post-credits scene or additional story reveal. |


## 2.77 Post-completion title screen — CANON DIRECTION

After the credits, return to the familiar main title-screen layout and menu arrangement. The background depiction of Greenwood may show subtle environmental improvements that reflect the completed journey, making the world feel healthier and more alive while remaining recognizable. Avoid a dramatic replacement scene or an implication that all damage and hardship have disappeared; recovery remains gradual and ongoing.

This is a restrained acknowledgment of the player's completed adventure. Exact visual changes, unlock conditions, save persistence, and implementation are not yet specified.

| 7.79 | 2026-12-09 | Approved a familiar post-completion title screen with subtle environmental improvements to Greenwood, acknowledging renewal without suggesting that all recovery is complete. |


## 2.78 Save-specific renewed title screen — CANON DIRECTION

Show the subtly renewed Greenwood title-screen background only when the player loads a save file that has completed the game. Incomplete save files and new games retain the original title-screen presentation. The visual acknowledgment belongs to that completed playthrough rather than becoming a global change for every save.

The exact completion-state flag, save-slot switching behavior, and technical persistence implementation remain to be specified.

| 7.80 | 2026-12-09 | Approved the renewed title screen as save-specific: completed saves show it, while incomplete and new saves retain the original presentation. |


## 2.79 New game after completion — CANON DIRECTION

Starting a new game uses the original Greenwood title-screen presentation and original opening-world state. Completion state and renewed title-screen presentation remain associated with the completed save and do not carry over into the new playthrough. The completed save remains intact and continues to show its post-completion presentation when loaded.

Exact save-slot management and reset behavior remain technical implementation details.

| 7.81 | 2026-12-09 | Approved fresh-start behavior after completion: new games use the original title-screen and opening-world state, while the completed save retains its renewal state. |


## 2.80 Completed-save details — CANON DIRECTION

A completed save slot displays a clear completion status and a small number of meaningful statistics associated with that specific playthrough. Keep the save-selection presentation concise, legible, and useful; it should acknowledge the player's accomplishments without becoming a crowded statistics or achievement dashboard. Do not treat the statistics as a speed-oriented score or imply that one play style is the only valid measure of a completed adventure.

The precise statistics, terminology, visual layout, and any additional detail revealed after selecting a save remain undecided and require later design approval.

| 7.82 | 2026-12-09 | Approved completed save slots displaying completion status and a few meaningful statistics; exact metrics and presentation remain open. |


## 2.81 Completed-save statistic categories — CANON DIRECTION

Completed save slots should summarize the adventure using a concise balance of three statistic categories:

- **Story progress:** major milestones and regions explored.
- **Helping Greenwood:** communities helped and restoration efforts completed.
- **Exploration:** secrets discovered, collectibles found, and optional areas explored.

These categories acknowledge the player's narrative progress, meaningful contributions to Greenwood, and discoveries made beyond the critical path. They should communicate accomplishments without turning the save slot into an exhaustive checklist, score, speed ranking, or demand for complete optional collection. Completion status remains distinct from optional completion percentage.

The exact counters, labels, limits, handling of partially completed activities, and visual layout remain undecided pending further design.

| 7.83 | 2026-12-09 | Approved balanced completed-save statistics for story progress, helping Greenwood, and exploration; exact counters and presentation remain open. |


## 2.82 Completed-save status trigger — CANON DIRECTION

Set a save's status to **Complete** when the player has finished the main story and reached the end of the credits. Completion is based on finishing Knot's central adventure, not on exhausting optional content. Restoration side objectives, optional areas, secrets, and collectibles may remain unfinished without preventing the save from being marked Complete.

Continue tracking the approved statistic categories independently, so the save can clearly distinguish main-story completion from remaining restoration and exploration opportunities. The precise state transition, behavior if the credits are interrupted, and technical persistence remain implementation details to define.

| 7.84 | 2026-12-09 | Approved main-story completion as the save's Complete trigger after the credits; optional restoration and exploration are not required. |


## 2.83 Post-completion progress tracking — CANON DIRECTION

A player may continue using a completed save after the main story and credits. Further restoration work, helping communities, discovering secrets, collecting items, and exploring optional areas continue to update that save's corresponding statistics.

The save retains its **Complete** status because the main story has been finished. That status is independent of ongoing optional progress: it remains complete while the adventure statistics can continue to grow. This is continued play on the existing save, not a separately required post-game mode.

The precise post-credits return point, which activities remain available, any world-state changes, and technical tracking behavior remain to be specified.

| 7.85 | 2026-12-09 | Approved continued play after the credits, with restoration and exploration statistics continuing to update while the save remains Complete. |


## 2.84 Post-credits return point — CANON DIRECTION

On a completed save, the end of the credits returns the player to a designated post-game hub in Greenwood. This central location provides a clear place from which to continue optional play: exploring, helping communities, completing restoration work, and pursuing remaining discoveries. Activity completed after the credits continues updating the save's statistics without changing its **Complete** main-story status.

This is a post-credits continuation point within the existing save, not a separate required mode or another narrative ending. The hub's exact location, visual design, inhabitants, available activities, and connections to the wider world remain undecided.

| 7.86 | 2026-12-09 | Approved a designated central Greenwood hub as the post-credits return point for continued optional play. |


## 2.85 Post-game hub identity — CANON DIRECTION

The post-game hub is a restored central gathering place in Greenwood. Its atmosphere and design should communicate welcome, shared effort, and renewed cooperation among the communities. It is a place shaped and cared for collectively by residents, not a royal seat, an expression of centralized authority, or a monument to Knot.

It serves as the central starting point for continued post-credits play, including exploration, community assistance, restoration activities, and optional discoveries. The exact site, name, architectural style, residents, services, and links to other areas have not yet been determined.

| 7.87 | 2026-12-09 | Approved a restored central Greenwood gathering place as the post-game hub, symbolizing renewed cooperation among communities. |


## 2.86 Post-game hub visual identity — CANON DIRECTION

The post-game hub blends:
- The warmth and accessibility of a woodland village square.
- Ancient Greenwood structures and features restored and integrated with the living landscape.
- Distinct architectural contributions from multiple communities, brought together into a coherent shared place.

The visual language should express both continuity with Greenwood's past and renewal through cooperation. Wooden buildings and practical communal spaces sit alongside greenery, ancient stonework, visible roots, and restored features. Regional influences should remain legible as contributions to a shared gathering place, not as disconnected or competing styles.

The exact site plan, materials, motifs, and specific contributions from individual communities remain undecided.

| 7.88 | 2026-12-09 | Approved a blended post-game hub aesthetic combining a woodland village square, restored ancient Greenwood features, and architecture contributed by multiple communities. |


## 2.87 Post-game hub population — CANON DIRECTION

The post-game hub is populated primarily by familiar characters Knot and the player have encountered during the adventure. Its atmosphere should communicate continuity, recognition, and the warmth of returning to people whose stories and challenges the player knows.

The hub should prioritize meaningful familiar faces over an indiscriminate crowd of newly introduced strangers. The exact returning cast, character activities, schedules, and post-story changes to individual circumstances remain undecided.

| 7.89 | 2026-12-09 | Approved familiar characters encountered during the adventure as the primary population of the post-game hub. |


## 2.88 Post-game hub activities — CANON DIRECTION

The post-game hub primarily functions as Knot's practical home base between adventures. Players can prepare for further exploration by accessing equipment, upgrades, supplies, and useful information before heading back into Greenwood.

This function reinforces the main gameplay loop and keeps Knot's adventures at the center of post-game play. The hub supports continued exploration on the completed save rather than becoming a separate required mode. Specific services, vendors, upgrade systems, supply sources, and preparation interactions have not yet been defined.

| 7.90 | 2026-12-09 | Approved adventure preparation as the primary purpose of the post-game hub: equipment, upgrades, supplies, and useful information. |


## 2.89 Post-game world access — CANON DIRECTION

The post-game hub provides a world map that allows players to travel conveniently to locations they have previously discovered throughout Greenwood. It should make explored destinations easy to review and support revisiting places where optional exploration, restoration, or community activities remain.

The world map is the approved primary method for longer-distance post-game travel from the hub. Its visual design, interaction model, destination eligibility rules, travel restrictions, and any costs have not yet been determined.

| 7.91 | 2026-12-09 | Approved a world map in the post-game hub for convenient travel to previously discovered Greenwood locations. |


## Visual asset record — ART-KNOT-003

- **Name:** Knot Animation Concept Sheet v01.
- **Source:** Generated concept image, 1536×1024 RGBA PNG; the source contains transparency (alpha channel).
- **Archive status:** Original PNG preserved in the ChatGPT Library at `/The Legend of Pikka/Rendered Artwork/Knot Animation Concept Sheet v01(1).png`. A binary copy in this GitHub repository is still outstanding; do not describe it as repository-archived until the PNG itself is committed under `assets/rendered/characters/`.
- **Visual role:** Expanded concept reference for Knot's four-direction walking and idle poses, sword attacks, hurt, jump, item use, celebration, defeat, expressions, turnaround views, and equipment motifs.
- **Character continuity:** Knot remains the brown-furred anthropomorphic squirrel hero with expressive eyes, pointed ears, large curled cream-tipped tail, reddish-copper tunic and matching cap, dark belt with gold buckle, boots, and wooden sword. Copper remains the canonical clothing palette; alternate equipment colorways visible in the concept are exploratory only and do not change canon.
- **Production status:** Concept reference only. Not approved as a runtime atlas. Before integration, redraw/reconstruct selected poses as a consistent transparent sprite atlas; define exact frame bounds, facing-direction order, animation frame counts, pivot/foot anchors, and timing; verify silhouettes and equipment consistency at gameplay scale.
- **Next production milestone:** Build and review a dedicated Knot set for four-direction idle, walk cycles, and wooden-sword attacks. Preserve this original concept unchanged and create derived production versions as separately versioned assets.


## Visual asset record — ART-KNOT-004

- **Name:** Knot Four-Direction Animation Sheet v02.
- **Source:** Generated 1024×1536 RGBA PNG. The file has an alpha channel with transparent background pixels; the brown appearance in some previews is not a solid background layer.
- **Archive status:** Original PNG preserved in the ChatGPT Library at `/The Legend of Pikka/Rendered Artwork/Knot Four-Direction Animation Sheet v02.png`. A binary copy in this GitHub repository is still outstanding; do not describe it as repository-archived until the PNG itself is committed under `assets/rendered/characters/`.
- **Layout:** 4 columns × 12 rows. Rows 1–4 are idle poses (front, left, right, rear); rows 5–8 are walking poses in the same direction order; rows 9–12 are wooden-sword attack poses in the same direction order. Each row is intended as a four-frame sequence.
- **Visual role:** Focused production-reference atlas to guide Knot's core directional movement and combat animation. It supersedes neither the original ART-KNOT-003 concept nor the established character canon.
- **Character continuity:** Preserve Knot's brown fur, expressive eyes, pointed ears, large curled cream-tipped tail, reddish-copper tunic and matching cap, dark belt with gold buckle, boots, and wooden sword. Copper remains the canonical clothing palette.
- **Production status:** Better scoped for frame extraction than ART-KNOT-003, but still a generated concept—not yet approved as a runtime atlas. Inspection confirms transparent background pixels, but some character artwork touches or crosses the nominal 256×128 cell boundaries. The visual 4×12 arrangement is therefore not safe for direct frame slicing. Reconstruct or re-space the selected poses into isolated, consistently bounded frames; normalize foot pivots, verify left/right facing against movement, test alpha edges, and confirm attack timing at gameplay scale. Do not connect it to the game until those checks pass.
- **Next production milestone:** Validate and prepare a derived runtime atlas with fixed frame dimensions, row metadata, animation timing, and a small in-browser preview/test harness. Keep this original PNG unchanged and version any derived output separately.


## 2.90 Post-game world map presentation — CANON DIRECTION

The post-game hub's world map combines a traditional illustrated fantasy-map presentation with subtle magical details connected to Heartroot and personal discoveries recorded by Knot. Greenwood's forests, rivers, settlements, landmarks, and known destinations should be presented clearly and invitingly.

Heartroot's visual presence should be atmospheric and restrained, reinforcing the living connection between regions without compromising map readability. Knot's discoveries should give the map a personal adventure-journal quality, reflecting meaningful places and findings as his knowledge of Greenwood grows. The map remains a functional navigation aid, not merely decorative artwork.

Exact illustration style, symbols, annotations, discovery-update behavior, and travel presentation remain undecided.

| 7.92 | 2026-12-09 | Approved a traditional illustrated world map enhanced by subtle Heartroot magic and Knot's personal discoveries. |


## 2.91 World map exploration and discovery — CANON DIRECTION

The world map presents Greenwood's general geography while preserving the mystery of unexplored areas through obscured or incomplete regional presentation. As Knot explores and makes meaningful discoveries, important landmarks, local details, and useful information are gradually revealed.

The map represents Knot's growing knowledge of Greenwood rather than providing an omniscient view from the beginning. It should support orientation and convenient revisiting while preserving the reward of exploration. Exact visual treatment of unknown regions, discovery triggers, and the information revealed remain undecided.

| 7.93 | 2026-12-09 | Approved general geography with mysterious unexplored regions and gradual map revelations through Knot's discoveries. |


## 2.92 World map location markers and annotations — CANON DIRECTION

Discovered destinations use a layered visual language: attractive illustrated icons provide character and distinguish locations; simple recognizable symbols support quick reading; and occasional handwritten notes or small sketches from Knot give the map a personal adventure-journal quality.

The combination must remain clear and uncluttered, with navigation information easy to identify. Exact icon designs, symbol meanings, handwriting treatment, annotation triggers, and the selection of discoveries that receive notes remain undecided.

| 7.94 | 2026-12-09 | Approved illustrated location icons with clear supporting symbols and occasional handwritten notes or sketches from Knot. |


## 2.93 World map quest and activity information — CANON DIRECTION

The world map displays clear markers for important active quests and objectives. Optional details in Knot's adventure journal provide additional context for objectives, discoveries, and clues. Smaller optional activities are represented through subtle visual hints rather than prominent markers that crowd the map.

The map and journal are complementary: the map communicates location and supports travel, while the journal offers optional remembered context. The system should remain helpful without turning exploration into a checklist. Exact marker hierarchy, journal structure, hint treatment, and filtering controls remain undecided.

| 7.95 | 2026-12-09 | Approved important quest markers, optional journal details, and subtle hints for side activities on the world map. |


## 2.94 Post-game world map fast travel — CANON DIRECTION

The post-game world map supports convenient fast travel to destinations the player has previously discovered. Selecting a known destination triggers a short illustrated travel sequence showing Knot journeying across Greenwood before arriving, preserving a sense of adventure rather than using an abrupt teleport transition.

Fast travel is for revisiting discovered destinations; it does not reveal or unlock unknown locations by itself. Exact animation design, duration, transition behavior, and any additional eligibility rules remain undecided.

| 7.96 | 2026-12-09 | Approved fast travel to previously discovered destinations with a short illustrated journey sequence featuring Knot. |


## 2.95 Fast-travel destination eligibility — CANON DIRECTION

Fast travel is generally available to discovered locations that are established as safe arrival points. Selected destinations require relevant story progress, completed restoration, or other meaningful preparation before becoming eligible for fast travel. Eligibility requirements should be grounded in each location's actual condition and the player's progress, not arbitrary restrictions.

Fast travel must not bypass important adventure progression or allow Knot to arrive in places that are not yet safe or accessible. Exact destination categories, unlock conditions, and map communication of eligibility remain undecided.

| 7.97 | 2026-12-09 | Approved safe discovered destinations as the general fast-travel rule, with selected destinations gated by story progress, restoration, or preparation. |


## 2.96 Communicating fast-travel availability — CANON DIRECTION

World-map destinations remain visible even when fast travel to them is unavailable. The map clearly communicates that fast travel is currently unavailable and provides a concise explanation. An optional hint may indicate what Knot needs to accomplish to unlock fast travel.

The presentation should clarify requirements without unnecessarily revealing discoveries or removing appropriate mystery. Exact icons, wording, and hint presentation remain undecided.

| 7.98 | 2026-12-09 | Approved visible unavailable destinations with clear fast-travel status, concise explanation, and optional unlock hint. |


## 2.97 Fast-travel costs and requirements — CANON DIRECTION

Fast travel between established safe destinations is free and does not consume currency or a dedicated resource. Special or unusually distant journeys may carry meaningful requirements when those requirements are grounded in story progression, Heartroot conditions, or preparation in the world. These should not become routine travel taxes.

Specific exceptional journeys and their requirements remain undecided.

| 7.99 | 2026-12-09 | Approved free fast travel between established safe destinations, with meaningful story- or world-based requirements reserved for exceptional journeys. |


## 2.98 Fast travel during danger — CANON DIRECTION

Ordinary fast travel cannot be used during active combat or immediate danger. Specific story events, special locations, or abilities may provide intentional exceptions that let Knot escape in a contextually meaningful way. These exceptions must not turn fast travel into a routine way to bypass encounters.

Exact trigger conditions and mechanics remain undecided.

| 8.00 | 2026-12-09 | Approved normal fast-travel restrictions during combat and immediate danger, with intentional story-, location-, or ability-based exceptions. |


## 2.99 Events during fast travel — CANON DIRECTION

Fast travel normally plays as a short, uninterrupted illustrated journey. Selected routes may feature meaningful events tied to the locations along the way, including discoveries, familiar-character encounters, or story-related moments. Such events are intentional and occasional, not random or routine interruptions. They should enrich the sense of a living Greenwood without undermining the convenience of fast travel.

Exact routes, event content, frequency, and presentation remain undecided.

| 8.01 | 2026-12-09 | Approved normally uninterrupted illustrated fast travel, with occasional intentional, route-specific discoveries, character encounters, or story events. |


## 2.100 Knot's position on the world map — CANON DIRECTION

The player's current position on the world map is primarily shown with a small illustrated marker of Knot. A subtle directional or positional indicator may supplement it where needed for clarity, particularly when navigating larger or more detailed regions. The illustrated character marker remains the primary cue; supporting navigation information must not overpower the map's visual identity or personal adventure-journal quality.

Exact marker artwork, scale, animation, indicator design, and contextual variations remain undecided.

| 8.02 | 2026-12-09 | Approved illustrated Knot as the primary world-map position marker, with subtle supporting directional or positional guidance when useful. |


## 2.101 Contextual variations for Knot's world-map marker — CANON DIRECTION

Knot's illustrated position marker may reflect meaningful activities, including exploring, visiting settlements, and investigating discoveries. These context-based variations add personality and communicate what Knot is doing on the map. Knot must remain recognizable in every variation, and the marker must retain its clarity as a position indicator.

Exact activity categories, poses, expressions, and visual treatments remain undecided.

| 8.03 | 2026-12-09 | Approved context-based variations to Knot's world-map marker for meaningful activities, while keeping him recognizable. |


## 2.102 Facing direction on Knot's world-map marker — CANON DIRECTION

Knot's illustrated world-map marker communicates his location and may reflect meaningful contextual activity, but it does not show or track which direction he is facing. No facing-direction indicator is needed; the map should remain visually clean and focused on clear position information.

| 8.04 | 2026-12-09 | Approved no facing-direction indicator for Knot's world-map marker. |


## 2.103 Knot animation exploration sheet v03 — REFERENCE ONLY

A further visual exploration sheet was generated on 2026-12-10 and preserved in ChatGPT Library as `/The Legend of Pikka/Rendered Artwork/Knot Animation Exploration Sheet v03.png`. It depicts Knot in the established reddish-copper tunic and cap, with his brown fur, cream-tipped curled tail, belt, boots, and wooden sword. The sheet explores idle, walking, sword-attack, and hurt/damage poses across four labeled directions.

**Status: REFERENCE ONLY — NOT APPROVED FOR PRODUCTION OR RUNTIME.** The render includes a visible brown backdrop treatment and embedded section/direction labels. Although the PNG is RGBA and contains transparent pixels, it is not a clean isolated-frame atlas. Frame cells, spacing, pivots, and boundaries have not been validated for slicing. Do not import it into the game, derive runtime frames from it, or replace any existing sprite until a clean, consistent, transparent, unlabelled sheet passes the production acceptance checks.

The next production pass remains three separately generated, tightly controlled sheets (idle, walk, and sword attack), with fixed cell dimensions, consistent character scale and ground/pivot alignment, four directions in the agreed order (down/front, left, right, up/rear), and verified frame boundaries. Each frame must be independently inspectable before integration.

| 8.05 | 2026-12-10 | Archived Knot animation exploration v03 as a reference only; visible backdrop treatment and embedded labels disqualify it as a production sprite atlas. |


## 2.104 Knot idle direction study v04 — REFERENCE ONLY

Generated 2026-12-10 and preserved in ChatGPT Library at `/The Legend of Pikka/Rendered Artwork/Knot Idle Direction Study v04.png`. The image explores front, left, right, and rear views of Knot in his canonical copper-red clothing, brown fur, cream curled tail, belt, and boots.

**Status: REFERENCE ONLY — NOT A TRANSPARENT PRODUCTION SHEET.** Inspection confirms the PNG is RGB (1536×1024), not RGBA; the checkerboard transparency pattern is baked into the image. The four frames in each direction also have only very subtle pose variation and are not yet a convincing idle animation cycle. The image may guide direction and character appearance, but must not be sliced, keyed, or integrated into runtime.

Production acceptance remains: genuine alpha transparency (not a checkerboard simulation), no labels/background, isolated consistent cells, a readable breathing/tail idle cycle, consistent scale and ground pivot, clear front/left/right/rear views, and verified cell boundaries. If any criterion fails, preserve as reference only.

| 8.06 | 2026-12-10 | Archived idle direction study v04; checkerboard is baked into RGB pixels and pose variation is insufficient for production. |


## 2.105 Knot multi-animation exploration sheet v05 — REFERENCE ONLY

Generated 2026-12-10 and preserved in ChatGPT Library at `/The Legend of Pikka/Rendered Artwork/Knot Multi-Animation Exploration Sheet v05.png`. The 1536×1024 RGBA image presents idle, walk, run, wooden-sword attack, hurt/damage, jump, and item-use concepts with direction labels. Knot retains the copper-red outfit, brown fur, cream tail, belt, boots, and wooden sword.

**Status: REFERENCE ONLY — NOT A PRODUCTION ATLAS.** The render is another broad overview rather than the requested isolated idle study. Its labeled, dense multi-animation layout and apparent brown backdrop treatment make it unsuitable for direct slicing. The PNG has an alpha channel (alpha range 0–254), but this alone does not establish a clean transparent background or valid frame boundaries. Do not integrate it into runtime.

The next attempt should remain narrowly scoped to idle only: four separate direction rows (down/front, left, right, up/rear), a small fixed number of genuinely distinct breathing/tail frames per row, no text, no backdrop, no effects, and no other animation categories. Validate the image's alpha channel and cell boundaries before treating it as production art.

| 8.07 | 2026-12-10 | Archived broad multi-animation exploration v05 as reference only; it does not satisfy the isolated idle-sheet milestone. |
