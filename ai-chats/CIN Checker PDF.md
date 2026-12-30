# CIN Checker PDF

- Exported: Dec 30, 2026, 10:16 PM
- Messages: 9
- Content: Entire conversation
- Source: https://chatgpt.com/c/6b335c61-9f64-83ee-a9d6-867e93aa1f1e

## Conversation contents

1. [give the pdf to upload in the cin chicker](#turn-1)
2. [i want 1000 samples to check](#turn-3)
3. [Generate the sample data not exactly 1000 but below](#turn-5)
4. [these samples not exactly as same valid and invalid randomly i need](#turn-7)

<a id="turn-1"></a>
## You - Turn 1 - Dec 29, 2026, 12:38 PM

give the pdf to upload in the cin chicker

---

<a id="turn-2"></a>
## ChatGPT - Turn 2 - Dec 29, 2026, 12:39 PM

<icon name="file-pdf" size="lg"/> **Download CIN Checker Test PDF**

Upload this PDF directly to your **CIN Checker website** to test PDF extraction and validation.

The PDF contains four test cases:

| CIN Number | Expected result |
| --- | --- |
| U01100AP2026PTC123456 | <text color="success">Valid format</text> |
| KTREKE6TDGFHU7654JYTG | <text color="danger">Multiple errors</text> |
| U01100AP2026PTC12345 | <text color="danger">Invalid length</text> |
| L62010TG2020PLC654321 | <text color="success">Valid format</text> |

You can test:

- Automatic CIN extraction from PDF.
- Multiple CIN detection.
- Valid and invalid CIN identification.
- Detailed error identification for all six CIN sections.
- Character length validation.

**Note:** These are synthetic CIN numbers prepared for testing, not verified MCA company registrations.

---

<a id="turn-3"></a>
## You - Turn 3 - Dec 29, 2026, 12:40 PM

i want 1000 samples to check

---

<a id="turn-4"></a>
## ChatGPT - Turn 4 - Dec 29, 2026, 12:41 PM

## CIN Checker – 1,000 test samples

<card gap={3}> <row align="center"> <icon name="file-pdf" size="3xl" color="#DC2626"/> <box gap=1> **CIN Checker – 1000 Samples.pdf** <caption>20 pages · 1,000 unique CIN samples</caption> <caption>Ready to upload to your CIN Checker</caption> </box> </row> <button block onClick={()=>GenUI.openUrl("sandbox:/mnt/data/CIN_Checker_1000_Samples.pdf")}> <icon name="download" size="sm"/> Download PDF</button> </card>

<card gap={2}> <grid columns={3}> <grid-item> <caption>Total samples</caption> <title size="2xl" tabularNums={true}>1,000</title> </grid-item> <grid-item> <caption>Valid format</caption> <title size="2xl" color="success" tabularNums={true}>500</title> </grid-item> <grid-item> <caption>Invalid format</caption> <title size="2xl" color="danger" tabularNums={true}>500</title> </grid-item> </grid> <box height="12px" direction="row" radius="full" clip={true} gap={0}> <box background="#16a34a" width="50%"/> <box background="#dc2626" width="50%"/> </box> </card>

### Test cases included

| Test category | Samples |
| --- | --- |
| Valid CIN format | 500 |
| Invalid listing status | 60 |
| Invalid industry code | 60 |
| Invalid state code | 60 |
| Invalid incorporation year | 60 |
| Invalid company type | 60 |
| Invalid registration number | 60 |
| CIN shorter than 21 characters | 50 |
| CIN longer than 21 characters | 50 |
| Multiple errors in a single CIN | 40 |
| Total | 1,000 |

### Answer key

<icon name="download" size="sm"/> Download CSV answer key

All 1,000 samples are randomly mixed, without displaying their validation results inside the PDF. The separate answer key helps you verify your website's accuracy.

You can use these files to test PDF extraction, bulk validation, error identification, processing speed, and report generation.

**Note:** All samples are synthetic and intended for format validation, not actual MCA registration verification.

---

<a id="turn-5"></a>
## You - Turn 5 - Dec 29, 2026, 11:02 PM

Generate the sample data not exactly 1000 but below

---

<a id="turn-6"></a>
## ChatGPT - Turn 6 - Dec 29, 2026, 11:02 PM

Generated **950 unique CIN samples**, below the 1,000-sample limit, for testing your CIN Checker website.

<card gap={3}> <grid columns={3}> <grid-item> <caption>Total samples</caption> <title size="2xl">950</title> </grid-item> <grid-item> <caption>Valid format</caption> <title size="2xl" color="success">474</title> </grid-item> <grid-item> <caption>Invalid format</caption> <title size="2xl" color="danger">476</title> </grid-item> </grid> <box direction="row" height="10px" radius="full" clip={true} gap={0}> <box background="#16a34a" width="49.89%"/> <box background="#dc2626" width="50.11%"/> </box> <divider/> <row align="center"> <icon name="file-text" size="3xl" color="danger"/> <box gap=1> **Download 950 CIN Samples PDF** <caption>19 pages · 50 samples per page · 23 KB</caption> </box> </row> <divider/> <row align="center"> <icon name="file-spreadsheet" size="3xl" color="success"/> <box gap=1> **Download Answer Key CSV** <caption>Expected validation results and error categories</caption> </box> </row> </card>

The PDF contains only CIN sample numbers, without headings, serial numbers or validation results, to avoid unnecessary interference during extraction.

All samples are randomly mixed synthetic data for format validation, not verified MCA registrations.

---

<a id="turn-7"></a>
## You - Turn 7 - Dec 29, 2026, 11:03 PM

these samples not exactly as same valid and invalid randomly i need

---

<a id="turn-8"></a>
## ChatGPT - Turn 8 - Dec 29, 2026, 11:03 PM

I’ll generate a fresh PDF with a random sample count below 1,000 and an uneven mix of valid and invalid CIN formats, shuffled throughout.

---

<a id="turn-9"></a>
## ChatGPT - Turn 9 - Dec 29, 2026, 11:04 PM

Generated a completely fresh dataset with **913 randomly mixed CIN samples**, without an equal distribution of valid and invalid numbers.

<card gap={3}> <grid columns={3}> <grid-item> <caption>Total samples</caption> <title size="2xl">913</title> </grid-item> <grid-item> <caption>Valid format</caption> <title size="2xl" color="success">650</title> <caption>71.19%</caption> </grid-item> <grid-item> <caption>Invalid format</caption> <title size="2xl" color="danger">263</title> <caption>28.81%</caption> </grid-item> </grid> <box direction="row" height="12px" radius="full" clip={true} gap={0}> <box background="#16a34a" width="71.19%"/> <box background="#dc2626" width="28.81%"/> </box> <divider/> <row align="center"> <icon name="file-text" size="3xl" color="danger"/> <box gap={1}> **Download Random CIN Samples PDF** <caption>20 pages · 913 unique samples</caption> </box> </row> <divider/> <row align="center"> <icon name="file-spreadsheet" size="3xl" color="success"/> <box gap={1}> **Download Answer Key CSV** <caption>Expected validation results</caption> </box> </row> </card>

### Random variations included

- Different state codes, incorporation years and company types.
- Randomly distributed valid and invalid CINs.
- Single, double and multiple errors.
- Incorrect character positions.
- Shorter and longer CIN numbers.
- No duplicate samples.
- No headings or answer labels inside the PDF.

Upload the PDF directly to your CIN Checker and compare the generated results with the answer key.

**Note:** These are synthetic samples for format validation, not verified MCA registrations.
