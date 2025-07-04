import { useRef } from "react";
import { Button, Group } from "@mantine/core";
import { IconDownload } from "@tabler/icons-react";
import { AppName, LogoSmall } from "../../Lib/data";
import "./styles.scss";

export default function Certificate() {
  const data = {
    name: "John Doe",
    course: "React Course",
    date: "2021-01-01",
  };
  const certRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    if (!certRef.current) return;
    const printContents = certRef.current.innerHTML;
    const win = window.open("", "_blank");
    win!.document.write(`
      <html>
        <head>
          <title>Certificate</title>
          <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;900&family=Inter:wght@400;700&display=swap" rel="stylesheet">
          <style>
            body { background: #f8f9fa; margin: 0; }
            .certificate-print {
              width: 900px; margin: 40px auto; padding: 48px 56px; background: rgba(255,255,255,0.98); border-radius: 18px; box-shadow: 0 8px 48px rgba(120,80,255,0.10); border: 2.5px solid #a084ee; font-family: 'Montserrat', 'Inter', Arial, sans-serif;
            }
            .cert-title { font-size: 2.8rem; font-weight: 900; letter-spacing: -2px; margin-bottom: 18px; background: linear-gradient(90deg,#845ef7 0%,#a084ee 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
            .cert-name { font-size: 2.2rem; font-weight: 800; margin: 18px 0 8px 0; color: #4b2995; }
            .cert-course { font-size: 1.5rem; font-weight: 700; color: #845ef7; margin-bottom: 18px; }
            .cert-date { font-size: 1.1rem; color: #888; margin-bottom: 32px; }
            .cert-logo { width: 90px; margin-bottom: 18px; }
            .cert-signature { margin-top: 48px; display: flex; justify-content: flex-end; align-items: center; gap: 18px; }
            .cert-signature-line { border-bottom: 2px solid #a084ee; width: 180px; height: 32px; }
            .cert-signature-label { color: #a084ee; font-weight: 700; font-size: 1.1rem; letter-spacing: 1px; }
          </style>
        </head>
        <body>
          <div class="certificate-print">${printContents}</div>
        </body>
      </html>
    `);
    win!.document.close();
    setTimeout(() => win!.print(), 300);
  };

  return (
    <div className="certificate-page">
      <Group justify="end" mb={24}>
        <Button
          leftSection={<IconDownload size={18} />}
          color="violet"
          radius="xl"
          size="md"
          onClick={handlePrint}
        >
          Download PDF
        </Button>
      </Group>
      <div className="certificate-container" ref={certRef}>
        {/* Background Graphics */}
        <div className="certificate-bg-graphics">
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 1100 700"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ position: "absolute", inset: 0 }}
          >
            <defs>
              <linearGradient
                id="wave1"
                x1="0"
                y1="0"
                x2="1100"
                y2="700"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#e0c3fc" stopOpacity="0.32" />
                <stop offset="1" stopColor="#8ec5fc" stopOpacity="0.18" />
              </linearGradient>
              <linearGradient
                id="wave2"
                x1="0"
                y1="700"
                x2="1100"
                y2="0"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#a084ee" stopOpacity="0.13" />
                <stop offset="1" stopColor="#fbc2eb" stopOpacity="0.10" />
              </linearGradient>
            </defs>
            <ellipse cx="900" cy="-80" rx="320" ry="180" fill="url(#wave1)" />
            <ellipse cx="200" cy="780" rx="320" ry="180" fill="url(#wave2)" />
            <ellipse
              cx="1050"
              cy="650"
              rx="90"
              ry="60"
              fill="#a084ee"
              fillOpacity="0.08"
            />
            <ellipse
              cx="50"
              cy="50"
              rx="90"
              ry="60"
              fill="#845ef7"
              fillOpacity="0.07"
            />
          </svg>
        </div>
        <div className="certificate-content">
          <div className="certificate-header">
            <img src={LogoSmall} alt="logo" className="cert-logo" />
          </div>
          <div className="cert-title">Certificate of Completion</div>
          <div
            className="cert-desc"
            style={{
              marginBottom: 32,
              color: "#888",
              fontSize: 18,
              fontWeight: 500,
            }}
          >
            This is to certify that
          </div>
          <div className="cert-name">{data.name}</div>
          <div
            className="cert-desc"
            style={{
              marginBottom: 12,
              color: "#888",
              fontSize: 18,
              fontWeight: 500,
            }}
          >
            has successfully completed the course
          </div>
          <div className="cert-course">{data.course}</div>
          <div className="cert-date">Awarded on {data.date}</div>
          <div className="cert-signature">
            <div className="cert-signature-line"></div>
            <div className="cert-signature-label">{AppName} Director</div>
          </div>
        </div>
      </div>
    </div>
  );
}
