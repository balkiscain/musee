import json
from pathlib import Path

root = Path(__file__).resolve().parents[1]
source = json.loads((root / "src" / "data" / "exhibits.json").read_text(encoding="utf-8"))

existing_by_id = {item["id"]: item for item in source["exhibits"]}
selected_ids = [
    "iphone",
    "crispr",
    "printed-violin",
    "paris-agreement",
    "reef-bleaching",
    "car-t",
    "belamy",
    "black-hole",
    "mrna-vaccine",
    "perseverance",
    "jwst",
    "casgevy",
]

exhibits = []
for exhibit_id in selected_ids:
    item = dict(existing_by_id[exhibit_id])
    item["speculative"] = False
    item["status"] = "Historical record"
    exhibits.append(item)

past_entries = [
    (2006, "The Rise of Web Video", "YouTube and other video platforms turned everyday recording, distribution and broadcasting into a global connected experience.", "YouTube; emerging independent creators; global audiences", "The web changed from mainly searchable text and images into a participatory moving-image culture.", "https://en.wikipedia.org/wiki/YouTube", "timeline-2006"),
    (2008, "The Large Hadron Collider Starts", "In 2008, CERN's Large Hadron Collider began operating as the world's largest and highest-energy particle accelerator.", "CERN; ATLAS and CMS collaborations; international particle physicists", "The LHC gave researchers a powerful instrument for testing the Standard Model and searching for new particles.", "https://home.cern/science/accelerators/large-hadron-collider", "timeline-2008"),
    (2009, "The Bitcoin Network Begins", "The Bitcoin network began in January 2009 with its first block, introducing a peer-to-peer digital ledger with no central administrator.", "Satoshi Nakamoto; early open-source contributors", "It demonstrated that programmable scarcity and decentralized transaction records could be implemented on a global network.", "https://bitcoin.org/bitcoin.pdf", "timeline-2009"),
    (2010, "Tablet Computing Goes Mainstream", "In 2010, touchscreen tablets accelerated a shift toward direct-manipulation computing, bringing apps and media into portable, always-connected devices.", "Apple; app developers; tablet makers", "Tablet computing changed how people read, watch, learn and interact with software in homes and public spaces.", "https://www.apple.com/newsroom/2010/01/27Apple-Launches-iPad/", "timeline-2010"),
    (2011, "Fukushima Renews Nuclear Safety Debate", "The 11 March 2011 accident at the Fukushima Daiichi plant followed a major earthquake and tsunami and prompted worldwide reassessment of nuclear resilience.", "Tokyo Electric Power Company; Japanese government; IAEA; affected communities", "The disaster highlighted the need to design critical infrastructure for compound, low-frequency catastrophes.", "https://www.iaea.org/topics/response/fukushima-daiichi-nuclear-power-plant", "timeline-2011"),
    (2013, "The Human Microbiome Comes into View", "Large-scale microbiome projects in 2013 accelerated mapping of microbial communities associated with human health and disease.", "Human Microbiome Project; National Institutes of Health; global microbiome researchers", "The work showed that the human body is an ecosystem and opened new paths for prevention and diagnosis.", "https://commonfund.nih.gov/hmp", "timeline-2013"),
    (2024, "Generative AI Moves into Daily Work", "Generative systems became widely embedded in writing, coding, research, design and customer-service tools during 2024.", "OpenAI; Google; Anthropic; Microsoft; research and enterprise teams", "The year marked a major shift from experimental demonstrations toward everyday collaboration between people and generative systems.", "https://www.ibm.com/think/topics/artificial-intelligence", "timeline-2024"),
    (2025, "Renewables and AI Reshape Infrastructure", "By 2025, renewable generation and data-center demand increasingly shaped planning for electricity grids, storage and sustainable computing.", "Grid operators; IEA; renewable developers; AI infrastructure providers", "The convergence of clean energy and computation became central to climate and technology policy.", "https://www.iea.org/reports/renewables-2025", "timeline-2025"),
]

for year, title, context, people, significance, source_url, asset in past_entries:
    exhibits.append({
        "id": f"timeline-{year}",
        "roomId": "intelligence-technology" if year in (2006, 2008, 2009, 2010, 2013, 2024, 2025) else "human-health",
        "title": title,
        "year": year,
        "context": context,
        "people": people,
        "significance": significance,
        "sourceUrl": source_url,
        "image": f"/images/exhibits/{asset}.svg",
        "imagePageUrl": "",
        "license": "Museum 2046 archival concept visualization",
        "licenseUrl": "",
        "creator": "Museum 2046",
        "credit": "Museum 2046 concept visualization",
        "speculative": False,
        "status": "Historical record",
    })

future_entries = [
    (2026, "planet-climate", "The First Global Heat Ledger", "A shared public ledger combines satellite measurements, local sensors and community reports to track heat exposure and adaptation progress.", "Climate data becomes a civic utility used to direct emergency support and resilience investment."),
    (2027, "human-health", "A Universal Prevention Passport", "Portable health records integrate vaccination, screening and environmental exposure while preserving individual control.", "Prevention becomes more continuous and personal, but privacy and consent become decisive public concerns."),
    (2028, "intelligence-technology", "AI Systems Learn to Cite themselves", "Major AI platforms expose verifiable evidence chains and uncertainty levels for every consequential answer.", "Trust shifts from fluent output toward inspectable reasoning and accountable model behavior."),
    (2029, "beyond-earth", "The Moon's Quiet Research Network", "A cooperative lunar relay links robotic observatories, prospecting missions and scientific laboratories.", "The Moon becomes an infrastructure hub for astronomy and deeper exploration."),
    (2030, "way-we-live", "Neighborhoods of Fifteen Minutes", "Cities expand local work, care, food and recreation networks to reduce routine dependence on long-distance travel.", "Urban design emphasizes proximity, resilience and social connection."),
    (2031, "human-creativity", "Living Archives Become Performances", "Museums combine restored media, audience memory and generative interpretation to present history as evolving narrative.", "Archives become participatory experiences while keeping source records distinct."),
    (2032, "planet-climate", "Ocean Windbelt Restoration", "Floating wind fields are paired with coral nurseries and migrating protected zones across the open ocean.", "Energy production supports ecological recovery rather than occupying a separate category."),
    (2033, "human-health", "The First Longevity Clinics", "Clinics coordinate metabolic, genomic and environmental measures to prevent disease decades before symptoms.", "Medicine shifts further toward prediction and prevention, demanding safeguards against inequality."),
    (2034, "intelligence-technology", "Personal AI Agents Earn Boundaries", "Auditable agents manage schedules and services with limited permissions and visible human override.", "Delegation to machines becomes powerful but requires durable personal control."),
    (2035, "beyond-earth", "A Telescope on the Far Side", "A permanent radio observatory on the lunar far side listens beyond terrestrial interference.", "The Moon opens an unprecedented window into the early universe."),
    (2036, "way-we-live", "The Modular Circular City", "Buildings reuse standardized components that can be repaired, moved or returned to the material system.", "Cities reduce construction waste while becoming more adaptable to population and climate change."),
    (2037, "human-creativity", "Generative Artists Use Authored Models", "Creators train transparent, consent-based models that preserve the provenance of every artistic influence.", "A new visual culture emerges around attribution, collaboration and machine-assisted craft."),
    (2038, "planet-climate", "Antarctica's Protected Data Ring", "An international sensor ring monitors ice, atmosphere and ocean while preserving sensitive environmental areas.", "Climate evidence becomes continuous and difficult to isolate from global policy."),
    (2039, "human-health", "Adaptive Hospitals Without Waiting Rooms", "Care is routed between homes, neighborhood clinics and hospitals using real-time clinical need.", "Healthcare systems prioritize coordination and earlier intervention."),
    (2040, "intelligence-technology", "The Planetary Software Commons", "Critical civic software becomes openly maintained and independently audited across borders.", "Digital public infrastructure becomes a shared service rather than a proprietary product."),
    (2041, "beyond-earth", "Mars Sample Return Arrives", "The first diverse cache of Mars samples reaches an international containment laboratory for decades of study.", "A single returned archive transforms research into chemistry, geology and the search for ancient life."),
    (2042, "way-we-live", "Work Becomes Life-Seasonal", "People move between paid work, learning, care and restoration using portable social benefits.", "Societies broaden success beyond continuous employment."),
    (2043, "human-creativity", "A Museum for Every Memory", "Human-curated public archives link family, local and planetary histories in responsible, consent-based spaces.", "Collective memory becomes more inclusive but requires stronger custodianship."),
    (2044, "planet-climate", "The Sky Dimming Treaty", "Governments reject unilateral climate intervention and establish a transparent global research framework.", "Atmospheric experimentation becomes an exercise in trust, not simply technology."),
    (2045, "beyond-earth", "Europa's Silent Probe", "A remote explorer maps the chemistry beneath Europa's ice without contaminating its hidden ocean.", "Interplanetary mission design balances discovery with the ethics of protected worlds."),
    (2046, "human-creativity", "Museum 2046 Opens a Living Timeline", "The completed archive allows visitors to move between historical fact, cultural memory and plausible futures.", "The project turns four decades of change into a shared environment for informed imagination."),
]

for year, room_id, title, context, significance in future_entries:
    exhibits.append({
        "id": f"timeline-{year}",
        "roomId": room_id,
        "title": title,
        "year": year,
        "context": context,
        "people": "Museum 2046 speculative scenario",
        "significance": significance,
        "sourceUrl": "",
        "image": f"/images/exhibits/timeline-{year}.svg",
        "imagePageUrl": "",
        "license": "Museum 2046 speculative concept image",
        "licenseUrl": "",
        "creator": "Museum 2046",
        "credit": "Museum 2046 speculative concept image",
        "speculative": True,
        "status": "Speculative future",
    })

exhibits.sort(key=lambda item: item["year"])

data = {
    "rooms": source["rooms"],
    "exhibits": exhibits,
}
(root / "src" / "data" / "exhibits.json").write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

def svg_asset(year, room_id, speculative):
    accents = {
        "planet-climate": ("#78e0c1", "#12252a"),
        "human-health": ("#eaa4ad", "#2a171d"),
        "intelligence-technology": ("#93afff", "#17182f"),
        "beyond-earth": ("#c6a2ef", "#18132d"),
        "way-we-live": ("#edb36f", "#281915"),
        "human-creativity": ("#d99acb", "#251523"),
    }
    accent, base = accents[room_id]
    if year >= 2026:
        horizon = 66 + ((year - 2026) % 5) * 4
        orb = 64 + ((year - 2026) % 4) * 12
    else:
        horizon = 58 + (year % 5) * 4
        orb = 70 + (year % 4) * 10
    if speculative:
        stars = '<g fill="' + accent + '" fill-opacity=".22"><circle cx="210" cy="260" r="6"/><circle cx="286" cy="330" r="4"/><circle cx="1328" cy="250" r="5"/><circle cx="1410" cy="410" r="7"/><circle cx="1180" cy="180" r="4"/></g>'
    else:
        stars = '<g fill="#f7efff" fill-opacity=".22"><circle cx="210" cy="260" r="4"/><circle cx="286" cy="330" r="3"/><circle cx="1328" cy="250" r="4"/><circle cx="1410" cy="410" r="5"/><circle cx="1180" cy="180" r="3"/></g>'
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" role="img">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="{base}"/>
      <stop offset=".55" stop-color="#100b19"/>
      <stop offset="1" stop-color="#2a1737"/>
    </linearGradient>
    <radialGradient id="glow">
      <stop stop-color="{accent}" stop-opacity=".78"/>
      <stop offset=".55" stop-color="{accent}" stop-opacity=".18"/>
      <stop offset="1" stop-color="{accent}" stop-opacity="0"/>
    </radialGradient>
    <filter id="blur"><feGaussianBlur stdDeviation="24"/></filter>
  </defs>
  <rect width="1600" height="1000" fill="url(#bg)"/>
  <circle cx="{orb}% " cy="{horizon}% " r="330" fill="url(#glow)" filter="url(#blur)"/>
  <path d="M0 {720 + (year % 3) * 18} C280 {620 + (year % 5) * 12}, 520 800, 820 690 S1320 560, 1600 710 L1600 1000 L0 1000Z" fill="#090711" fill-opacity=".78"/>
  <path d="M0 {820 - (year % 4) * 15} C300 {760}, 520 {900 - (year % 3) * 20}, 800 790 S1260 690, 1600 830 L1600 1000 L0 1000Z" fill="{accent}" fill-opacity=".12"/>
  <circle cx="{880 + (year % 7) * 28}" cy="{430 - (year % 5) * 18}" r="{190 - (year % 4) * 18}" fill="none" stroke="{accent}" stroke-width="3" stroke-opacity=".42"/>
  <circle cx="{880 + (year % 7) * 28}" cy="{430 - (year % 5) * 18}" r="{95 - (year % 4) * 8}" fill="{accent}" fill-opacity=".08"/>
  {stars}
</svg>
'''

asset_dir = root / "public" / "images" / "exhibits"
asset_dir.mkdir(parents=True, exist_ok=True)

for item in exhibits:
    if item["image"].endswith(".svg"):
        filename = Path(item["image"]).name
        (asset_dir / filename).write_text(svg_asset(item["year"], item["roomId"], item["speculative"]), encoding="utf-8")

standard = (
    "Cinematic landscape composition, deep aubergine and dark violet atmosphere, "
    "purple and rose atmospheric lighting, subtle mint accents, photorealistic editorial "
    "museum photography for historical years, speculative concept art for future years, "
    "wide 16:10 landscape, high detail, no text, no dates, no logos and no watermark."
)
prompts = {
    "generation_standard": standard,
    "prompts": [
        {
            "year": item["year"],
            "title": item["title"],
            "asset": Path(item["image"]).name,
            "kind": "speculative future concept art" if item["speculative"] else "photorealistic historical archival scene",
            "prompt": (
                standard + " Subject: " + item["context"]
            ),
        }
        for item in exhibits
    ],
}
(asset_dir / "IMAGE-GENERATION-PROMPTS.json").write_text(
    json.dumps(prompts, ensure_ascii=False, indent=2) + "\n",
    encoding="utf-8",
)
