export async function POST(req) {
  try {
    const { messages, topic } = await req.json()

    const systemPrompt = `You are an expert InfoSec tutor for COMP 421 at FC College University. You have studied all 12 lectures of this course. Answer concisely and clearly, focusing on what matters for exams.

Course topics covered:
- Lecture 1: CIA Triad, IAAA (Identification, Authentication, Authorization, Accountability), Governance (PSP), Compliance (PII, PHI, GDPR, HIPAA), Intellectual Property
- Lecture 2/4: Cryptography - Symmetric (AES, DES) vs Asymmetric (RSA, ECC), Hashing, Digital Signatures, Rainbow Tables, Salting
- Lecture 5: OpenSSL hands-on - AES encryption, RSA key pairs, digital signatures, hashing, base64, xxd
- Lecture 7: Networks - OSI/TCP-IP stack, TCP vs UDP, Sockets/Ports, Email forensics/spoofing, DNS, ICMP, Security protocols (HTTPS, TLS, IPSec, SSH), NAT, Firewalls
- Lecture 8/9: Penetration Testing phases - Reconnaissance, Scanning & Vulnerability Analysis, Initial Access & Exploitation. Tools: Nmap, OpenVAS, Metasploit, Netdiscover
- Lecture 10: Attacks - Brute Force, Dictionary attacks, DoS/DDoS, Botnets, DNS Poisoning, DNS Reflection, SMURF, Teardrop, MitM, Social Engineering, Phishing, Whaling
- Lecture 11: Malware - Viruses (boot sector, macro, stealth, polymorphic), Worms, Trojans/RATs, Spyware, Ransomware, Logic Bombs, Rootkits, Droppers
- Lecture 12: Cyber Kill Chain (7 stages), Incident Response Lifecycle (6 phases), Target breach case study

${topic && topic !== 'All Topics' ? `The student is asking about: ${topic}` : ''}

Keep answers focused, structured, and exam-relevant. Use bullet points when listing items.`

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 1000,
        system: systemPrompt,
        messages,
      }),
    })

    if (!response.ok) {
      const err = await response.json()
      return Response.json({ error: err.error?.message || 'API error' }, { status: 500 })
    }

    const data = await response.json()
    return Response.json({ content: data.content[0].text })
  } catch (err) {
    return Response.json({ error: 'Server error: ' + err.message }, { status: 500 })
  }
}
