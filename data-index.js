// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  show: { n: "TV shows", count: 4444, min: 10, person: 0, f: ["Created by", "Starring", "Network", "Made by", "Awards"] },
  animated: { n: "Animated TV shows", count: 1621, min: 6, person: 0, f: ["Created by", "Voices", "Network", "Made by"] },
  mini: { n: "Miniseries", count: 760, min: 5, person: 0, f: ["Created by", "Starring", "Network"] },
  program: { n: "Talk, game, reality and news shows", count: 395, min: 8, person: 0, f: ["Presented by", "Network"] },
  character: { n: "TV characters", count: 1587, min: 6, person: 0, f: ["Appears in", "Played by", "Created by"] },
  channel: { n: "TV channels and networks", count: 374, min: 8, person: 0, f: ["Owner", "Headquarters"] },
  award: { n: "TV awards", count: 90, min: 3, person: 0, f: ["Presented by"] },
  actor: { n: "TV actors", count: 2633, min: 35, person: 1, f: ["Awards", "Spouse"] },
  presenter: { n: "TV presenters and hosts", count: 966, min: 20, person: 1, f: ["Known for", "Employer", "Awards"] }
};
