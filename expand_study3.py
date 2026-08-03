with open("src/data/studyMaterials.ts", "r") as f:
    code = f.read()

code = code.replace(
    'concept: "A primary key',
    'concept: "A primary key uniquely identifies each record in a database table (e.g. ID Number). It cannot be null and must be unique. A foreign key is a field in one table that uniquely identifies a row of another table, creating a relationship between them."'
)

code = code.replace(
    'concept: "Normalization reduces',
    'concept: "Normalization reduces data redundancy and prevents data anomalies (Insert, Update, Delete anomalies). In 1NF, you eliminate repeating groups and ensure atomic values. In 2NF, you remove partial dependencies (where non-key attributes depend on only part of a composite key). In 3NF, you remove transitive dependencies (where a non-key attribute depends on another non-key attribute)."'
)

code = code.replace(
    'concept: "Social engineering manipulates',
    'concept: "Social engineering manipulates people into giving up confidential information. For example, Phishing uses fake emails pretending to be a bank. Ransomware encrypts your files and demands payment. A Trojan horse disguises itself as legitimate software but contains malicious code. A Firewall acts as a barrier, monitoring incoming and outgoing network traffic based on security rules."'
)

code = code.replace(
    'concept: "Virtual reality immerses',
    'concept: "Virtual reality (VR) completely immerses the user in a simulated environment using a headset. Augmented Reality (AR) overlays digital information onto the real world (e.g., Pokémon GO). Blockchain is a decentralized, distributed ledger used for secure transactions like cryptocurrencies. Cloud Computing delivers services (servers, storage, databases) over the Internet."'
)

code = code.replace(
    'concept: "SaaS provides software',
    'concept: "SaaS (Software as a Service) provides complete applications over the internet (e.g. Gmail). IaaS (Infrastructure as a Service) provides virtualized computing resources over the internet (e.g., virtual machines). PaaS (Platform as a Service) provides hardware and software tools, usually for application development. Virtualization uses software to create an abstraction layer over computer hardware, allowing multiple operating systems (VMs) to run on one physical machine."'
)

with open("src/data/studyMaterials.ts", "w") as f:
    f.write(code)
print("Expanded roadmap study materials")
