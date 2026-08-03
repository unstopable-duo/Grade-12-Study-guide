with open("src/data/studyMaterials.ts", "r") as f:
    code = f.read()

# Add more robust concepts
code = code.replace(
    'concept: "A Star topology connects',
    'concept: "A Star topology connects all devices to a central switch. It is highly reliable because if one node cable breaks, only that node fails, while the rest of the network stays online. A Bus topology uses a single central backbone cable; it is cheaper but less reliable because a backbone break takes the whole network down."'
)
code = code.replace(
    'concept: "Protocols are rules',
    'concept: "Protocols are universal rules for communication. TCP/IP is the foundational suite for the Internet, handling data packets. HTTP is for transferring web pages securely. FTP is optimized for bulk file transfers, and SMTP manages the sending of emails across servers."'
)

with open("src/data/studyMaterials.ts", "w") as f:
    f.write(code)
print("Expanded more study materials")
