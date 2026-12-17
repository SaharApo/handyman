/**
 * פרומפטים ליצירת איורים באמצעות Gemini.
 * חשוב: אלה איורים להמחשה בלבד, לא תמונות של עבודות אמיתיות.
 * לכן אין בהם טקסט (עברית נשברת בתמונות מ-AI) ואין אנשים אמיתיים.
 */
export const STYLE =
  "Flat friendly vector-style illustration, soft pastel palette (lavender, peach, mint, cream), clean shapes with a thin dark navy outline, gentle shading, cheerful and tidy, generous empty space, no text, no letters, no numbers, no logos, no watermark. Full-bleed composition that fills the entire canvas edge to edge: no white border, no frame, no split panels, one single scene. Subject: ";

export const MASCOT =
  "A friendly cartoon handyman character with a yellow hard hat, round peach-colored face, blue overalls and a wrench. ";

export type Prompt = { group: "home" | "categories" | "services" | "guides"; id: string; aspect: "4:3" | "16:9"; subject: string };

export const prompts: Prompt[] = [
  { group: "home", id: "hero", aspect: "4:3", subject: `${MASCOT}standing in the foreground of a cozy single living room, filling most of the frame, smiling, holding a toolbox in one hand and a wrench in the other, a sofa, a window and a plant behind him.` },

  { group: "categories", id: "furniture", aspect: "4:3", subject: "a cozy living room with a wall-mounted TV, floating shelves, a flat-pack wardrobe being assembled and a toolbox on the floor." },
  { group: "categories", id: "plumbing", aspect: "4:3", subject: "a bright bathroom and kitchen sink area with a modern faucet, a toilet and a small wrench, calm and clean." },
  { group: "categories", id: "doors", aspect: "4:3", subject: "a front door with a new handle and lock, a window with a rolled-up roller shutter, and a screwdriver nearby." },
  { group: "categories", id: "painting", aspect: "4:3", subject: "a freshly painted pastel wall with a paint roller, a paint tray and a stepladder, drop cloth on the floor." },
  { group: "categories", id: "garden", aspect: "4:3", subject: "a small tidy garden with potted plants, a garden hose with a sprinkler, a lawn and a small swimming pool corner." },
  { group: "categories", id: "tech", aspect: "4:3", subject: "a Wi-Fi router with signal waves, a small wireless security camera, a smartphone and a smart speaker on a shelf." },
  { group: "categories", id: "maintenance", aspect: "4:3", subject: "an apartment key, a clipboard checklist with tick marks (no readable text) and a small toolbox next to a front door." },

  { group: "services", id: "furniture-assembly", aspect: "4:3", subject: "a half-assembled flat-pack wardrobe with panels, screws in a small tray and an allen key on the floor." },
  { group: "services", id: "move-disassembly-reassembly", aspect: "4:3", subject: "a dismantled bed frame and wardrobe parts stacked neatly next to moving boxes." },
  { group: "services", id: "tv-wall-mounting", aspect: "4:3", subject: "a flat TV mounted on a living room wall above a low cabinet, a drill and a spirit level on the cabinet." },
  { group: "services", id: "shelves-installation", aspect: "4:3", subject: "floating wooden shelves on a wall with books and a plant, a drill and a level beside them." },
  { group: "services", id: "hanging-pictures-mirrors", aspect: "4:3", subject: "a wall with a large round mirror and a few framed abstract pictures, a hammer and picture hooks on a table." },
  { group: "services", id: "curtains-and-rods", aspect: "4:3", subject: "a window with a curtain rod and soft curtains, a small stepladder in front." },
  { group: "services", id: "mosquito-nets", aspect: "4:3", subject: "a window with a fine insect screen frame, a small mosquito outside the glass, sunny day." },
  { group: "services", id: "child-safety-installation", aspect: "4:3", subject: "a child-safe home corner with outlet covers, a cabinet latch, a corner guard and a toy on the floor." },
  { group: "services", id: "toilet-replacement", aspect: "4:3", subject: "a clean modern bathroom with a new white toilet, a wrench and a few plumbing parts on a mat." },
  { group: "services", id: "faucet-replacement", aspect: "4:3", subject: "a modern kitchen sink with a new chrome faucet, a small adjustable wrench next to it." },
  { group: "services", id: "siphon-replacement", aspect: "4:3", subject: "the open cabinet under a sink showing a clear drain trap pipe, a bucket and a wrench." },
  { group: "services", id: "drain-unclogging", aspect: "4:3", subject: "a bathroom sink with a plunger and a small drain snake coil beside it, water swirling down the drain." },
  { group: "services", id: "silicone-resealing", aspect: "4:3", subject: "a bathtub edge with a neat white sealant line, a caulking gun and a smoothing tool." },
  { group: "services", id: "shutter-repair", aspect: "4:3", subject: "a window with a roller shutter half raised, the strap and its box visible, a screwdriver below." },
  { group: "services", id: "door-handles-hinges", aspect: "4:3", subject: "an interior door with a new lever handle and shiny hinges, a screwdriver and small screws on a ledge." },
  { group: "services", id: "lock-cylinder-replacement", aspect: "4:3", subject: "a door lock with a new cylinder, a set of keys and a small screwdriver." },
  { group: "services", id: "cabinet-hinge-adjustment", aspect: "4:3", subject: "a kitchen cabinet door aligned perfectly, hinge detail visible, a screwdriver adjusting the hinge." },
  { group: "services", id: "small-repairs", aspect: "4:3", subject: "a handyman tool belt with a hammer, screwdriver, tape measure and pliers hanging on a hook beside a small checklist." },
  { group: "services", id: "wall-and-room-painting", aspect: "4:3", subject: "an empty room half painted in soft pastel, paint roller, tray and stepladder, floor covered with a cloth." },
  { group: "services", id: "tenant-touch-up-painting", aspect: "4:3", subject: "a hallway wall with a small patch being touched up with a brush, a small paint can and masking tape." },
  { group: "services", id: "garden-maintenance", aspect: "4:3", subject: "a tidy garden with trimmed bushes, hedge shears, a wheelbarrow with leaves and a lawn." },
  { group: "services", id: "irrigation-system", aspect: "4:3", subject: "a garden lawn with drip irrigation lines and a pop-up sprinkler spraying water in an arc." },
  { group: "services", id: "pool-cleaning", aspect: "4:3", subject: "a small backyard swimming pool with a long skimmer net and a pool brush on the edge, sparkling water." },
  { group: "services", id: "wifi-router-setup", aspect: "4:3", subject: "a Wi-Fi router on a shelf with signal arcs reaching a laptop, a phone and a TV in a living room." },
  { group: "services", id: "wireless-security-cameras", aspect: "4:3", subject: "a small wireless security camera mounted on a house wall by a door, a phone showing a generic camera view." },
  { group: "services", id: "smart-home-setup", aspect: "4:3", subject: "a smart home scene with a smart plug, a smart bulb, a smart speaker and a tablet showing simple icons." },
  { group: "services", id: "tv-streaming-setup", aspect: "4:3", subject: "a TV with a streaming box and remote on a coffee table, a cozy living room." },
  { group: "services", id: "computer-phone-help-seniors", aspect: "4:3", subject: "a kind helper sitting beside an older person at a table with a tablet and a phone, relaxed and patient (cartoon characters)." },
  { group: "services", id: "landlord-maintenance-plan", aspect: "4:3", subject: "a small apartment building front with a toolbox and a clipboard checklist (no readable text) at the entrance." },
  { group: "services", id: "move-in-out-prep", aspect: "4:3", subject: "an empty apartment room with moving boxes, a key on the floor and a toolbox with a fresh coat of paint on the wall." },

  { group: "guides", id: "replacing-a-toilet", aspect: "16:9", subject: "a bathroom with a measuring tape laid along a toilet base and wall, a notepad with sketch lines (no readable text)." },
  { group: "guides", id: "mounting-a-tv-on-the-wall", aspect: "16:9", subject: "a wall with a stud finder and pencil marks, a TV bracket and a level on a table, a living room behind." },
  { group: "guides", id: "assembling-ikea-wardrobe", aspect: "16:9", subject: "flat-pack wardrobe boxes and panels laid out in a bedroom, screws sorted in a tray, an allen key." },
  { group: "guides", id: "dripping-faucet", aspect: "16:9", subject: "a faucet with a single water drop falling into a sink, a small wrench and a rubber seal ring beside it." },
  { group: "guides", id: "stuck-roller-shutter", aspect: "16:9", subject: "a window with a roller shutter stuck halfway, a hand pointing at the strap box, tools on the sill." },
  { group: "guides", id: "apartment-check-before-move", aspect: "16:9", subject: "an apartment hallway with a clipboard checklist (no readable text), a camera on a table and boxes by the door." },
];
