export function mockAnalyzeDocument(text) {
  const textLower = text.toLowerCase();

  if (textLower.includes('summon') || textLower.includes('notice') || textLower.includes('appear')) {
    return {
      docType: 'Court Summons / Summons Notice',
      caseNum: extractCaseNumber(text) || 'CC/1247/2024',
      court: extractCourt(text) || 'Metropolitan Magistrate Court, New Delhi',
      dates: 'Hearing Date: 15 February 2025 | Filing Deadline: 5 February 2025',
      hindi: 'यह एक न्यायालय का समन है। इसका मतलब है कि आपको कोर्ट में हाजिर होना होगा। घबराएं नहीं — यह एक सामान्य प्रक्रिया है। आपको बताई गई तारीख पर कोर्ट जाना होगा। यदि आप नहीं जाते, तो अदालत आपके खिलाफ एकतरफा आदेश दे सकती है।',
      steps: [
        'तुरंत एक वकील से सलाह लें (NALSA से मुफ्त कानूनी सहायता मिल सकती है)',
        'Appear in court on the hearing date mentioned in the notice',
        'Carry all original documents related to the case',
        'If unable to appear, inform the court in advance via your lawyer',
        'Visit eCourts website to check full case status online'
      ]
    };
  }

  if (textLower.includes('bail') || textLower.includes('anticipatory')) {
    return {
      docType: 'Bail Application Order',
      caseNum: extractCaseNumber(text) || 'CrPC/456/2024',
      court: extractCourt(text) || 'Sessions Court, Mumbai',
      dates: 'Order Date: 10 January 2025 | Surrender Date: 20 January 2025',
      hindi: 'यह जमानत आदेश है। अदालत ने आपको या संबंधित व्यक्ति को जमानत दी है। इसका मतलब है कि कुछ शर्तों के साथ व्यक्ति को रिहा किया जा सकता है। जमानत की सभी शर्तों का पालन करना बहुत जरूरी है, अन्यथा जमानत रद्द हो सकती है।',
      steps: [
        'Fulfil all bail conditions mentioned in the order immediately',
        'Report to the police station if required (as per conditions)',
        'Do NOT leave the city/country without court permission',
        'Attend all future hearings without fail',
        'Consult your lawyer before any action'
      ]
    };
  }

  if (textLower.includes('cheque') || textLower.includes('ni act') || textLower.includes('138')) {
    return {
      docType: 'Cheque Bounce Notice (NI Act Section 138)',
      caseNum: extractCaseNumber(text) || 'CC/788/2024',
      court: 'Judicial Magistrate First Class (JMFC)',
      dates: 'Legal Notice Date: 1 Jan 2025 | Reply Deadline: 15 Jan 2025 | Next Hearing: 20 Feb 2025',
      hindi: 'यह चेक बाउंस का मामला है। किसी ने आपको एक चेक दिया था जो बैंक ने वापस कर दिया। यह एक आपराधिक मामला बन सकता है। सबसे पहले, बकाया राशि का भुगतान 15 दिनों के भीतर करने की कोशिश करें। यदि आप ऐसा करते हैं, तो मामला बंद हो सकता है।',
      steps: [
        'Pay the full cheque amount within 15 days of receiving this notice',
        'Payment will likely lead to settlement and case withdrawal',
        'If unable to pay, consult a lawyer ASAP — reply to the notice',
        'Keep all bank records and cheque stubs safely',
        'Collect payment receipts if settling out of court'
      ]
    };
  }

  if (textLower.includes('property') || textLower.includes('land') || textLower.includes('plot') || textLower.includes('khasra')) {
    return {
      docType: 'Property / Land Dispute Document',
      caseNum: extractCaseNumber(text) || 'CS/321/2024',
      court: extractCourt(text) || 'Civil Court, District Judge',
      dates: 'Filing Date: 5 Dec 2024 | Next Hearing: 25 March 2025',
      hindi: 'यह एक ज़मीन या संपत्ति विवाद का दस्तावेज़ है। किसी ने आपकी ज़मीन पर दावा किया है या आप किसी की ज़मीन पर दावा कर रहे हैं। इस मामले में आपको अपने ज़मीन के सभी कागज़ात (जैसे रजिस्ट्री, खसरा, खतौनी) इकट्ठा करने होंगे।',
      steps: [
        'Collect all land documents: Registry (sale deed), Khasra, Khatauni',
        'Hire a civil lawyer experienced in property disputes',
        'Visit the local Tehsil/Patwari office for land records',
        'Apply for a stay order if someone is trying to occupy your land',
        'Check property records on your state\'s Bhulekh/land portal'
      ]
    };
  }

  if (textLower.includes('consumer') || textLower.includes('complaint') || textLower.includes('defective') || textLower.includes('refund')) {
    return {
      docType: 'Consumer Court Notice',
      caseNum: extractCaseNumber(text) || 'CC/102/2024',
      court: 'District Consumer Disputes Redressal Commission',
      dates: 'Complaint Filed: 20 Nov 2024 | First Hearing: 15 Jan 2025',
      hindi: 'यह उपभोक्ता न्यायालय का दस्तावेज़ है। इसका मतलब है कि किसी ने किसी उत्पाद या सेवा में कमी के लिए शिकायत दर्ज की है। उपभोक्ता अदालत आम नागरिकों की मदद करती है और यहाँ वकील की ज़रूरत नहीं होती।',
      steps: [
        'Gather all bills, receipts, and warranty documents',
        'Keep a record of all communications with the company',
        'You can represent yourself — no lawyer required in consumer court',
        'Compensation can include refund + damages + legal costs',
        'Visit consumerhelpline.gov.in for online complaint status'
      ]
    };
  }

  return {
    docType: 'Legal Document (General)',
    caseNum: extractCaseNumber(text) || 'Case No. not found',
    court: extractCourt(text) || 'Court details not identified',
    dates: 'Please check the original document for dates',
    hindi: 'यह एक कानूनी दस्तावेज़ है जिसे हम पूरी तरह से पहचान नहीं पाए। कृपया इस दस्तावेज़ को किसी अनुभवी वकील को दिखाएं। NALSA (हेल्पलाइन: 15100) से आप मुफ्त कानूनी सहायता प्राप्त कर सकते हैं। घबराएं नहीं — हर समस्या का समाधान होता है।',
    steps: [
      'Show this document to a qualified lawyer as soon as possible',
      'Call NALSA helpline 15100 for free legal assistance',
      'Do not sign or act on any document without understanding it',
      'Visit your nearest District Legal Services Authority (DLSA)',
      'Check eCourts website if a case number is mentioned'
    ]
  };
}

function extractCaseNumber(text) {
  const match = text.match(/(?:case\s*(?:no|number)?\.?\s*)?([A-Z]{1,5}[\s/]\d{1,6}[\s/]\d{2,4})/i);
  return match ? match[1].trim() : null;
}

function extractCourt(text) {
  const courtKeywords = ['high court', 'supreme court', 'district court', 'sessions court', 'magistrate', 'tribunal'];
  const textLower = text.toLowerCase();
  for (const keyword of courtKeywords) {
    if (textLower.includes(keyword)) {
      const idx = textLower.indexOf(keyword);
      return text.substring(Math.max(0, idx - 10), idx + keyword.length + 30).trim();
    }
  }
  return null;
}