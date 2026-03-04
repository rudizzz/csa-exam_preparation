import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle, XCircle, Award } from 'lucide-react';

const CSAQuiz = () => {
  const questions = [
    {
      id: 1,
      question: "Which of the following fields in Windows logs defines the type of event occurred, such as Correlation Hint, Response Time, SQM, WDI Context, and so on?",
      options: ["Task Category", "Keywords", "Level", "Source"],
      correct: 1
    },
    {
      id: 2,
      question: "Which of the following Windows Event Id will help you monitors file sharing across the network?",
      options: ["7045", "4624", "5140", "4625"],
      correct: 2
    },
    {
      id: 3,
      question: "Identify the password cracking attempt involving a precomputed dictionary of plaintext passwords and their corresponding hash values to crack the password.",
      options: ["Dictionary Attack", "Bruteforce Attack", "Syllable Attack", "Rainbow Table Attack"],
      correct: 3
    },
    {
      id: 4,
      question: "What does the Security Log Event ID 4624 of Windows 10 indicate?",
      options: ["An account was successfully logged on", "New process executed", "A share was assessed", "Service added to the endpoint"],
      correct: 0
    },
    {
      id: 5,
      question: "If the SIEM generates the following four alerts at the same time: I.Firewall blocking traffic, II.SQL injection attempt, III.Data deletion attempt, IV.Brute-force attempt. Which alert should be given least priority as per effective alert triaging?",
      options: ["II", "III", "I", "IV"],
      correct: 2
    },
    {
      id: 6,
      question: "Rinni, SOC analyst, detected events with pattern '/OrderDetail.aspx?id=OD-001117'. What does this event log indicate?",
      options: ["Directory Traversal Attack", "XSS Attack", "SQL Injection Attack", "Parameter Tampering Attack"],
      correct: 3
    },
    {
      id: 7,
      question: "Which of the following is a correct flow of the stages in an incident handling and response (IH&R) process?",
      options: [
        "Preparation→Incident Recording→Incident Triage→Containment→Eradication→Recovery→Post-Incident Activities",
        "Incident Recording→Preparation→Containment→Incident Triage→Recovery→Eradication→Post-Incident Activities",
        "Containment→Incident Recording→Incident Triage→Preparation→Recovery→Eradication→Post-Incident Activities",
        "Incident Triage→Eradication→Containment→Incident Recording→Preparation→Recovery→Post-Incident Activities"
      ],
      correct: 0
    },
    {
      id: 8,
      question: "In which phase of Lockheed Martin's Cyber Kill Chain Methodology, adversary creates a deliverable malicious payload using an exploit and a backdoor?",
      options: ["Exploitation", "Weaponization", "Delivery", "Reconnaissance"],
      correct: 1
    },
    {
      id: 9,
      question: "A type of threat intelligence that finds out the information about the attacker by misleading them is known as?",
      options: ["Operational Intelligence", "Detection Threat Intelligence", "Threat Trending Intelligence", "Counter Intelligence"],
      correct: 3
    },
    {
      id: 10,
      question: "Jony detected IIS logs with SQL query patterns including SUBSTRING, SELECT MAX, CHAR, etc. What does this event log indicate?",
      options: ["XSS Attack", "SQL Injection Attack", "Parameter Tampering Attack", "Directory Traversal Attack"],
      correct: 1
    },
    {
      id: 11,
      question: "Which of the following event detection techniques uses User and Entity Behavior Analytics (UEBA)?",
      options: ["Rule-based detection", "Heuristic-based detection", "Signature-based detection", "Anomaly-based detection"],
      correct: 3
    },
    {
      id: 12,
      question: "Which threat intelligence helps understand how adversaries are expected to perform the attack, their technical capabilities and goals along with attack vectors?",
      options: ["Strategic Threat Intelligence", "Tactical Threat Intelligence", "Operational Threat Intelligence", "Analytical Threat Intelligence"],
      correct: 1
    },
    {
      id: 13,
      question: "Which one of the following is the correct flow for Setting Up a Computer Forensics Lab?",
      options: [
        "Planning→Physical location→Forensics lab licensing→Human resource→Work area→Physical security",
        "Planning→Physical location→Work area→Human resource→Physical security→Forensics lab licensing",
        "Planning→Forensics lab licensing→Physical location→Work area→Physical security→Human resource",
        "Planning→Physical location→Forensics lab licensing→Work area→Human resource→Physical security"
      ],
      correct: 3
    },
    {
      id: 14,
      question: "Sam detected an event matching regex /\\w*((\\%27)|(\\'))((\\ %6F)|o|(\\%4F))((\\ %72)|r|(\\%52))/ix. What does this indicate?",
      options: ["Parameter Tampering Attack", "Directory Traversal Attack", "SQL Injection Attack", "XSS Attack"],
      correct: 2
    },
    {
      id: 15,
      question: "Which of the following directory will contain logs related to printer access?",
      options: ["/var/log/cups/Printeraccess_log file", "/var/log/cups/access_log file", "/var/log/cups/Printer_log file", "/var/log/cups/accesslog file"],
      correct: 1
    },
    {
      id: 16,
      question: "Which of the following is a Threat Intelligence Platform?",
      options: ["Keepnote", "Apility.io", "TC Complete", "SolarWinds MS"],
      correct: 1
    },
    {
      id: 17,
      question: "Which data source can be used to detect the traffic associated with Bad Bot User-Agents?",
      options: ["Web Server Logs", "Switch Logs", "Windows Event Log", "Router Logs"],
      correct: 0
    },
    {
      id: 18,
      question: "Robin's organization can perform Correlation, Analytics, Reporting, Retention, Alerting, Visualization but needs MSSP for collection and aggregation. What SIEM model is this?",
      options: ["Cloud, Self-Managed", "Self-hosted, MSSP Managed", "Self-hosted, Self-Managed", "Hybrid Model, Jointly Managed"],
      correct: 3
    },
    {
      id: 19,
      question: "What is the correct sequence of SOC Workflow?",
      options: [
        "Collect, Ingest, Validate, Report, Respond, Document",
        "Collect, Ingest, Validate, Document, Report, Respond",
        "Collect, Respond, Validate, Ingest, Report, Document",
        "Collect, Ingest, Document, Validate, Report, Respond"
      ],
      correct: 0
    },
    {
      id: 20,
      question: "Which attack can be eradicated by using a safe API to avoid the use of the interpreter entirely?",
      options: ["Command Injection Attacks", "File Injection Attacks", "LDAP Injection Attacks", "SQL Injection Attacks"],
      correct: 3
    },
    {
      id: 21,
      question: "David couldn't find any suspicious events when an attack was initiated. This type of incident is categorized as?",
      options: ["False positive Incidents", "True Positive Incidents", "False Negative Incidents", "True Negative Incidents"],
      correct: 2
    },
    {
      id: 22,
      question: "What does the HTTP status codes 1XX represents?",
      options: ["Client error", "Success", "Informational message", "Redirection"],
      correct: 2
    },
    {
      id: 23,
      question: "What is the primary step advisable to contain a malware incident from spreading?",
      options: ["Leave it to network administrators", "Call the legal department", "Complaint to police", "Turn off the infected machine"],
      correct: 3
    },
    {
      id: 24,
      question: "Which attack can be eradicated by disabling 'allow_url_fopen and allow_url_include' in the php.ini file?",
      options: ["File Injection Attacks", "Command Injection Attacks", "URL Injection Attacks", "LDAP Injection Attacks"],
      correct: 0
    },
    {
      id: 25,
      question: "Which attack works like a dictionary attack, but adds some numbers and symbols to the words from the dictionary?",
      options: ["Birthday Attack", "Rainbow Table Attack", "Hybrid Attack", "Bruteforce Attack"],
      correct: 2
    },
    {
      id: 26,
      question: "Which Windows event is logged every time when a user tries to access the 'Registry' key?",
      options: ["4657", "4663", "4660", "4656"],
      correct: 3
    },
    {
      id: 27,
      question: "Which incident handling step focuses on limiting the scope and extent of an incident?",
      options: ["Data Collection", "Identification", "Containment", "Eradication"],
      correct: 2
    },
    {
      id: 28,
      question: "What type of event is recorded when an application driver loads successfully in Windows?",
      options: ["Information", "Error", "Warning", "Success Audit"],
      correct: 0
    },
    {
      id: 29,
      question: "Which framework describes the essential characteristics of an organization's security engineering process?",
      options: ["ITIL", "SOC-CMM", "SSE-CMM", "COBIT"],
      correct: 2
    },
    {
      id: 30,
      question: "Looking at a diagram showing a user requesting jason_file.html (404 Not found) and attacker injecting script alert. What type of attack is this?",
      options: ["Denial-of-Service Attack", "Cross-site Scripting Attack", "SQL Injection Attack", "Session Attack"],
      correct: 1
    },
    {
      id: 31,
      question: "Which tool is used to recover from web application incident?",
      options: ["Proxy Workbench", "Smoothwall SWG", "Symantec Secure Web Gateway", "CrowdStrike Falcon™ Orchestrator"],
      correct: 3
    },
    {
      id: 32,
      question: "An organization can do Visualization, Alerting, Analytics, Reporting, Retention but MSSP handles Correlation, Aggregation, Collection. What SIEM architecture?",
      options: ["Self-hosted, Jointly Managed", "Cloud, MSSP Managed", "Self-hosted, MSSP Managed", "Self-hosted, Self-Managed"],
      correct: 3
    },
    {
      id: 33,
      question: "In which log collection mechanism does the system or application send log records either on local disk or over the network?",
      options: ["push-based", "signature-based", "pull-based", "rule-based"],
      correct: 0
    },
    {
      id: 34,
      question: "What does [-n] in checkpoint firewall log syntax represent?",
      options: [
        "Display detailed log chains",
        "Speed up the process by not performing IP addresses DNS resolution",
        "Display both the date and the time",
        "Display account log records only"
      ],
      correct: 1
    },
    {
      id: 35,
      question: "What is the process of monitoring and capturing all data packets passing through a given network?",
      options: ["Port Scanning", "Network Scanning", "DNS Footprinting", "Network Sniffing"],
      correct: 3
    },
    {
      id: 36,
      question: "In Cisco ASA log '%ASA-5-11008', what does security level 5 indicate?",
      options: ["Warning condition message", "Normal but significant message", "Critical condition message", "Informational message"],
      correct: 1
    },
    {
      id: 37,
      question: "John detected Apache log matching Regex /(\\.|(%|%25)2E)(\\.|(%|%25)2E)(\\/|(%|%25)2F|\\\\|(%|%25)5C)/i. What does this indicate?",
      options: ["SQL Injection Attack", "XSS Attack", "Directory Traversal Attack", "Parameter Tampering Attack"],
      correct: 2
    },
    {
      id: 38,
      question: "Properly applied cyber threat intelligence helps SOC team discover TTPs. What does TTPs refer to?",
      options: ["Tactics, Threats, and Procedures", "Tactics, Targets, and Process", "Targets, Threats, and Process", "Tactics, Techniques, and Procedures"],
      correct: 3
    },
    {
      id: 39,
      question: "What does HTTPS Status code 403 represents?",
      options: ["Unauthorized Error", "Internal Server Error", "Forbidden Error", "Not Found Error"],
      correct: 2
    },
    {
      id: 40,
      question: "Which log storage method arranges event logs in the form of a circular buffer?",
      options: ["LIFO", "wrapping", "non-wrapping", "FIFO"],
      correct: 1
    },
    {
      id: 41,
      question: "What should Wesley AVOID when eradicating insecure deserialization attacks?",
      options: [
        "Understand security permissions for serialization",
        "Validate untrusted input to be serialized",
        "Deserialization of trusted data must cross a trust boundary",
        "Allow serialization for security-sensitive classes"
      ],
      correct: 3
    },
    {
      id: 42,
      question: "Which factor determines the choice of SIEM architecture?",
      options: ["DNS Configuration", "Network Topology", "SMTP Configuration", "DHCP Configuration"],
      correct: 1
    },
    {
      id: 43,
      question: "Which can help eliminate the burden of investigating false positives?",
      options: ["Not trusting security devices", "Treating every alert as high level", "Ingesting the context data", "Keeping default rules"],
      correct: 2
    },
    {
      id: 44,
      question: "Which threat intelligence is used by SIEM for supplying analysts with context using threat actor TTPs, malware campaigns, tools?",
      options: ["2 and 3", "1 and 3", "3 and 4", "1 and 2"],
      correct: 2
    },
    {
      id: 45,
      question: "What is the first step IRT will do to an incident escalated by SOC analyst?",
      options: ["Incident Recording", "Incident Classification", "Incident Analysis and Validation", "Incident Prioritization"],
      correct: 2
    },
    {
      id: 46,
      question: "For DoS/DDoS containment, providing additional bandwidth and increasing server capacity is called?",
      options: ["Degrading the Services", "Blocking the Attacks", "Absorbing the Attack", "Diverting the Traffic"],
      correct: 2
    },
    {
      id: 47,
      question: "Banter is formatting and structuring raw data. At which stage of threat intelligence life cycle?",
      options: ["Processing and Exploitation", "Dissemination and Integration", "Collection", "Analysis and Production"],
      correct: 0
    },
    {
      id: 48,
      question: "Jane detected event matching Regex /((%3C)|<)((%69)|i|(%49))((%6D)|m|(%4D))((%67)|g|(%47))[^\\n]+((% 3E)|>)/I. What does this indicate?",
      options: ["SQL Injection Attack", "Parameter Tampering Attack", "XSS Attack", "Directory Traversal Attack"],
      correct: 2
    },
    {
      id: 49,
      question: "Which are the responsibilities of SIEM Agents?",
      options: ["1 & 2 (Collecting and Normalizing data)", "1 & 4", "2 & 3", "3 & 1"],
      correct: 0
    },
    {
      id: 50,
      question: "Which component should be included in threat intelligence strategy plan to make it effective?",
      options: ["Threat buy-in", "Threat trending", "Threat pivoting", "Threat boosting"],
      correct: 1
    },
    {
      id: 51,
      question: "After confirming incident and assigning initial priority, what is L2 analyst's next action per SOC workflow?",
      options: ["Escalate to management", "Contact media", "Formally raise a ticket and forward to IRT", "Contact network administrator"],
      correct: 2
    },
    {
      id: 52,
      question: "Which command is used to enable logging in iptables?",
      options: ["$ iptables -A INPUT -j LOG", "$ iptables -A OUTPUT -j LOG", "$ iptables -B INPUT -j LOG", "$ iptables -B OUTPUT -j LOG"],
      correct: 0
    },
    {
      id: 53,
      question: "Which attack can be eradicated by converting all non-alphanumeric characters to HTML character entities before displaying user input?",
      options: ["Broken Access Control Attacks", "Session Management Attacks", "Web Services Attacks", "XSS Attacks"],
      correct: 3
    },
    {
      id: 54,
      question: "Which command is used to view iptables logs on Ubuntu and Debian distributions?",
      options: ["# tailf /var/log/messages", "$ tailf /var/log/kern.log", "$ tailf /var/log/sys/kern.log", "# tailf /var/log/sys/messages"],
      correct: 1
    },
    {
      id: 55,
      question: "Which formula represents the risk levels?",
      options: ["Level of risk = Consequence x Severity", "Level of risk = Consequence x Impact", "Level of risk = Consequence x Likelihood", "Level of risk = Consequence x Asset Value"],
      correct: 2
    },
    {
      id: 56,
      question: "Organization can only do log collection, rest of SIEM functions managed by MSSP. Which SIEM deployment?",
      options: ["Self-hosted, Jointly Managed", "Self-hosted, MSSP Managed", "Self-hosted, Self-Managed", "Cloud, MSSP Managed"],
      correct: 1
    },
    {
      id: 57,
      question: "John wants to prepare SIEM dashboard to identify locations of TOR traffic. Which data source to use?",
      options: [
        "Apache/Web Server logs with IP and Host Name",
        "DHCP/Logs with IP or hostnames with IPtoName resolution",
        "DNS/Web Server logs with IP addresses",
        "IIS/Web Server logs with IP and user agent IPtouseragent resolution"
      ],
      correct: 0
    },
    {
      id: 58,
      question: "According to forensics investigation process, what is the next step right after collecting evidence?",
      options: ["Set a Forensic lab", "Call Organizational Disciplinary Team", "Send to police station", "Create a Chain of Custody Document"],
      correct: 3
    },
    {
      id: 59,
      question: "Which is a set of standard guidelines for ongoing development, enhancement, storage of security standards for account data protection?",
      options: ["DARPA", "HIPAA", "PCI-DSS", "FISMA"],
      correct: 2
    },
    {
      id: 60,
      question: "What does Windows event ID 4740 indicate?",
      options: ["A user account was created", "A user account was disabled", "A user account was locked out", "A user account was enabled"],
      correct: 2
    },
    {
      id: 61,
      question: "Which contains the performance measures, and proper project and time management details?",
      options: ["Incident Response Process", "Incident Response Tactics", "Incident Response Policy", "Incident Response Procedures"],
      correct: 3
    },
    {
      id: 62,
      question: "Which stage is executed after identifying the required event sources?",
      options: [
        "Validating the event source against monitoring requirement",
        "Implementing and Testing the Use Case",
        "Defining Rule for the Use Case",
        "Identifying the monitoring Requirements"
      ],
      correct: 0
    },
    {
      id: 63,
      question: "Which tool can be used to filter web requests associated with SQL Injection attack?",
      options: ["ZAP proxy", "Hydra", "Nmap", "UrlScan"],
      correct: 3
    },
    {
      id: 64,
      question: "Where will Harley find IIS version 7.0 web server logs?",
      options: [
        "SystemDrive%\\LogFiles\\inetpub\\logs\\W3SVCN",
        "SystemDrive%\\inetpub\\logs\\LogFiles\\W3SVCN",
        "SystemDrive%\\inetpub\\LogFiles\\logs\\W3SVCN",
        "%SystemDrive%\\LogFiles\\logs\\W3SVCN"
      ],
      correct: 1
    },
    {
      id: 65,
      question: "Peter wants to check router logs generated by access control list numbered 210. What filter to add to 'show logging'?",
      options: ["show logging | access 210", "show logging | forward 210", "show logging | include 210", "show logging | route 210"],
      correct: 2
    },
    {
      id: 66,
      question: "Identify the attack where attacker exploits publicly known but still unpatched vulnerabilities.",
      options: ["DHCP Starvation", "Slow DoS Attack", "Zero-Day Attack", "DNS Poisoning Attack"],
      correct: 2
    },
    {
      id: 67,
      question: "Mike performed incident analysis and validation to check if incident is true or false positive. Which stage is he in?",
      options: ["Incident Disclosure", "Incident Recording and Assignment", "Post-Incident Activities", "Incident Triage"],
      correct: 3
    },
    {
      id: 68,
      question: "Attacker purchases $100 product for $10 by modifying URL from debit=100 to debit=10. What attack is this?",
      options: ["Parameter Tampering Attack", "Denial-of-Service Attack", "Session Fixation Attack", "SQL Injection Attack"],
      correct: 0
    },
    {
      id: 69,
      question: "Which HTTP status codes represent server error?",
      options: ["2XX", "5XX", "1XX", "4XX"],
      correct: 1
    },
    {
      id: 70,
      question: "Daniel wants to find the purpose and scope of planned incident response capabilities. What is he looking for?",
      options: ["Incident Response Mission", "Incident Response Vision", "Incident Response Resources", "Incident Response Intelligence"],
      correct: 0
    },
    {
      id: 71,
      question: "Which process refers to discarding packets at routing level without informing the source?",
      options: ["Load Balancing", "Drop Requests", "Black Hole Filtering", "Rate Limiting"],
      correct: 2
    },
    {
      id: 72,
      question: "According to Risk Matrix, what is risk level when probability is very high and impact is major?",
      options: ["Low", "Extreme", "Medium", "High"],
      correct: 1
    },
    {
      id: 73,
      question: "Juliea noticed large TXT, NULL payloads in logs. What does this indicate?",
      options: ["DHCP Starvation Attempt", "Covering Tracks Attempt", "Concurrent VPN Connections Attempt", "DNS Exfiltration Attempt"],
      correct: 3
    },
    {
      id: 74,
      question: "Which threat intelligence helps understand adversary intent and make informed decisions to ensure appropriate security aligned with risk?",
      options: ["Tactical Threat Intelligence", "Strategic Threat Intelligence", "Operational Threat Intelligence", "Functional Threat Intelligence"],
      correct: 1
    },
    {
      id: 75,
      question: "Which formula is used to calculate the EPS of the organization?",
      options: [
        "EPS = number of correlated events / time in seconds",
        "EPS = number of security events / time in seconds",
        "EPS = average number of correlated events / time in seconds",
        "EPS = number of normalized events / time in seconds"
      ],
      correct: 1
    },
    {
      id: 76,
      question: "Attacker inserted <script>alert('WARNING: error')</script> at end of URL. What attack is this?",
      options: ["SQL Injection Attack", "Cross-site Scripting Attack", "Denial-of-Service Attack", "Session Attack"],
      correct: 1
    },
    {
      id: 77,
      question: "Which data source will SOC Analyst use to monitor connections to insecure ports?",
      options: ["IIS Data", "DNS Data", "Netstat Data", "DHCP Data"],
      correct: 2
    },
    {
      id: 78,
      question: "Syslog message severity levels are labelled 0 to 7. What does level 0 indicate?",
      options: ["Alert", "Emergency", "Notification", "Debugging"],
      correct: 1
    },
    {
      id: 79,
      question: "Which attack inundates DHCP servers with fake DHCP requests to exhaust all available IP addresses?",
      options: ["DHCP Cache Poisoning", "DHCP Spoofing Attack", "DHCP Port Stealing", "DHCP Starvation Attacks"],
      correct: 3
    },
    {
      id: 80,
      question: "Chloe is checking Linux systems logs at /var/log/wtmp. What is she looking at?",
      options: ["Error log", "Login records", "System boot log", "General message and system-related stuff"],
      correct: 1
    },
    {
      id: 81,
      question: "Which attack causes sudden changes in file extensions or increase in file renames at rapid speed?",
      options: ["File Injection Attack", "Ransomware Attack", "DHCP starvation Attack", "DoS Attack"],
      correct: 1
    },
    {
      id: 82,
      question: "Which attack can be eradicated by filtering improper XML syntax?",
      options: ["Insufficient Logging and Monitoring Attacks", "Web Services Attacks", "CAPTCHA Attacks", "SQL Injection Attacks"],
      correct: 1
    },
    {
      id: 83,
      question: "John collected information from humans, social media, chat rooms about specific threats and created a malicious activity report. Which threat intelligence?",
      options: ["Technical Threat Intelligence", "Operational Threat Intelligence", "Tactical Threat Intelligence", "Strategic Threat Intelligence"],
      correct: 1
    },
    {
      id: 84,
      question: "According to Risk Matrix, what is risk level when probability is very low and impact is major?",
      options: ["Extreme", "Medium", "Low", "High"],
      correct: 1
    },
    {
      id: 85,
      question: "Which technique protects from flooding attacks originated from valid prefixes so they can be traced to true source?",
      options: ["Egress Filtering", "Rate Limiting", "Ingress Filtering", "Throttling"],
      correct: 2
    },
    {
      id: 86,
      question: "Attacker manipulated URL to read /etc/passwd: http://www.terabytes.com/process.php./../../../../etc/passwd. What attack?",
      options: ["Form Tampering Attack", "SQL Injection Attack", "Denial-of-Service Attack", "Directory Traversal Attack"],
      correct: 3
    },
    {
      id: 87,
      question: "Which formula represents the risk?",
      options: [
        "Risk = Likelihood x Impact x Severity",
        "Risk = Likelihood x Severity x Asset Value",
        "Risk = Likelihood x Consequence x Severity",
        "Risk = Likelihood x Impact x Asset Value"
      ],
      correct: 3
    },
    {
      id: 88,
      question: "John wants to monitor process creation from Windows endpoints. Which Splunk query?",
      options: [
        "index=windows LogName=Security EventCode=4688 NOT (Account_Name=*$)",
        "index=windows LogName=Security EventCode=4678 NOT (Account_Name=*$)",
        "index=windows LogName=Security EventCode=3688 NOT (Account_Name=*$)",
        "index=windows LogName=Security EventCode=5688 NOT (Account_Name=*$)"
      ],
      correct: 0
    },
    {
      id: 89,
      question: "John finalizes strategy, policies, and procedures for in-house SOC. What is his job role?",
      options: ["Security Engineer", "Security Analyst—L2", "Chief Information Security Officer (CISO)", "Security Analyst—L1"],
      correct: 2
    },
    {
      id: 90,
      question: "Which security technology attracts and traps people who attempt unauthorized or illicit utilization of the host system?",
      options: ["Honeypot", "Firewall", "De-Militarized Zone (DMZ)", "Intrusion Detection System"],
      correct: 0
    },
    {
      id: 91,
      question: "Which encoding replaces unusual ASCII characters with '%' followed by two-digit ASCII code in hexadecimal?",
      options: ["URL Encoding", "Unicode Encoding", "UTF Encoding", "Base64 Encoding"],
      correct: 0
    },
    {
      id: 92,
      question: "In which incident handling stage must the root cause be found from forensic results?",
      options: ["Evidence Handling", "Systems Recovery", "Evidence Gathering", "Eradication"],
      correct: 3
    },
    {
      id: 93,
      question: "Which technique involves scanning headers of IP packets leaving a network to ensure unauthorized traffic never leaves?",
      options: ["Egress Filtering", "Ingress Filtering", "Throttling", "Rate Limiting"],
      correct: 0
    },
    {
      id: 94,
      question: "Where is the reputation IP database in OSSIM SIEM to monitor traffic from known bad IPs?",
      options: [
        "/etc/ossim/siem/server/reputation/data",
        "/etc/ossim/reputation",
        "/etc/ossim/server/reputation.data",
        "/etc/siem/ossim/server/reputation.data"
      ],
      correct: 2
    },
    {
      id: 95,
      question: "Which event severity level in Windows logs indicates events not necessarily significant but may indicate possible future problem?",
      options: ["Warning", "Failure Audit", "Error", "Information"],
      correct: 0
    },
    {
      id: 96,
      question: "Which Windows feature is used to enable Security Auditing?",
      options: ["Local Group Policy Editor", "Windows Firewall", "Windows Defender", "Bitlocker"],
      correct: 0
    },
    {
      id: 97,
      question: "Attacker tries to discover all possible information about a target network before launching further attack. What attack?",
      options: ["DoS Attack", "Man-In-Middle Attack", "Ransomware Attack", "Reconnaissance Attack"],
      correct: 3
    },
    {
      id: 98,
      question: "Which is a default directory in Mac OS X that stores security-related logs?",
      options: ["/var/log/cups/access_log", "/Library/Logs/Sync", "~/Library/Logs", "/private/var/log"],
      correct: 3
    },
    {
      id: 99,
      question: "Which service provides phishing protection and content filtering to manage Internet experience with acceptable use policies?",
      options: ["I-Blocklist", "Apility.io", "OpenDNS", "Malstrom"],
      correct: 2
    },
    {
      id: 100,
      question: "Which report writing tool helps incident handlers generate efficient reports on detected incidents during incident response?",
      options: ["threat_note", "IntelMQ", "MagicTree", "Malstrom"],
      correct: 2
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswer = (optionIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion]: optionIndex
    });
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach((q, index) => {
      if (selectedAnswers[index] === q.correct) {
        correct++;
      }
    });
    setScore(correct);
    setShowResults(true);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setShowResults(false);
    setScore(0);
  };

  const getScoreColor = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-blue-600';
    if (percentage >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (showResults) {
    const percentage = ((score / questions.length) * 100).toFixed(1);
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-8">
          <div className="text-center">
            <Award className="w-24 h-24 mx-auto mb-6 text-yellow-500" />
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Kuis Selesai!</h1>
            <div className={`text-6xl font-bold mb-4 ${getScoreColor()}`}>
              {score} / {questions.length}
            </div>
            <div className="text-2xl text-gray-600 mb-8">
              Skor: {percentage}%
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <h2 className="text-xl font-semibold mb-4">Ringkasan Jawaban</h2>
              <div className="grid grid-cols-10 gap-2">
                {questions.map((q, index) => {
                  const isCorrect = selectedAnswers[index] === q.correct;
                  const isAnswered = selectedAnswers[index] !== undefined;
                  
                  return (
                    <button
                      key={index}
                      onClick={() => {
                        setCurrentQuestion(index);
                        setShowResults(false);
                      }}
                      className={`p-2 rounded font-semibold ${
                        !isAnswered 
                          ? 'bg-gray-300 text-gray-600' 
                          : isCorrect 
                            ? 'bg-green-500 text-white' 
                            : 'bg-red-500 text-white'
                      }`}
                    >
                      {index + 1}
                    </button>
                  );
                })}
              </div>
              <div className="flex justify-center gap-6 mt-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-500 rounded"></div>
                  <span>Benar</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-500 rounded"></div>
                  <span>Salah</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-gray-300 rounded"></div>
                  <span>Tidak Dijawab</span>
                </div>
              </div>
            </div>

            <button
              onClick={restartQuiz}
              className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
            >
              Mulai Ulang Kuis
            </button>
          </div>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const selectedAnswer = selectedAnswers[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-indigo-600 text-white p-6">
            <h1 className="text-3xl font-bold mb-2">Kuis CSA Exam</h1>
            <div className="flex justify-between items-center text-sm">
              <span>Soal {currentQuestion + 1} dari {questions.length}</span>
              <span>{Object.keys(selectedAnswers).length} Terjawab</span>
            </div>
            <div className="mt-3 bg-indigo-700 rounded-full h-2">
              <div 
                className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Question */}
          <div className="p-8">
            <div className="mb-6">
              <span className="inline-block bg-indigo-100 text-indigo-800 px-4 py-1 rounded-full text-sm font-semibold mb-4">
                Pertanyaan #{question.id}
              </span>
              <h2 className="text-xl md:text-2xl font-semibold text-gray-800 leading-relaxed">
                {question.question}
              </h2>
            </div>

            {/* Options */}
            <div className="space-y-3">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                
                return (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50'
                        : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mr-3 ${
                        isSelected 
                          ? 'border-indigo-600 bg-indigo-600' 
                          : 'border-gray-300'
                      }`}>
                        {isSelected && <div className="w-3 h-3 bg-white rounded-full"></div>}
                      </div>
                      <span className="font-medium text-gray-700">{option}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div className="bg-gray-50 p-6 flex justify-between items-center border-t">
            <button
              onClick={prevQuestion}
              disabled={currentQuestion === 0}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
                currentQuestion === 0
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
              Sebelumnya
            </button>

            {currentQuestion === questions.length - 1 ? (
              <button
                onClick={calculateScore}
                className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition"
              >
                <CheckCircle className="w-5 h-5" />
                Selesai & Lihat Hasil
              </button>
            ) : (
              <button
                onClick={nextQuestion}
                className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
              >
                Selanjutnya
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Question Grid Navigation */}
        <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
          <h3 className="font-semibold text-gray-700 mb-4">Navigasi Cepat</h3>
          <div className="grid grid-cols-10 gap-2">
            {questions.map((q, index) => (
              <button
                key={index}
                onClick={() => setCurrentQuestion(index)}
                className={`p-2 rounded font-semibold transition ${
                  index === currentQuestion
                    ? 'bg-indigo-600 text-white'
                    : selectedAnswers[index] !== undefined
                      ? 'bg-green-200 text-green-800'
                      : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CSAQuiz;
