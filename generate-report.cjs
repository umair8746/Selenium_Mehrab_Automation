// generate-report.cjs
const reporter = require("multiple-cucumber-html-reporter");
const fs = require("fs");

console.log("🚀 Starting report generation...");

const reportDir = "./reports";
const jsonPath = `${reportDir}/cucumber_report.json`;

if (!fs.existsSync(jsonPath)) {
  console.error(`❌ JSON report not found at: ${jsonPath}`);
  process.exit(1);
}

try {
  reporter.generate({
    jsonDir: reportDir,
    reportPath: "./reports/html",
    reportName: "Mehrab Automation Report",
    pageTitle: "Mehrab E2E Test Report",
    metadata: {
      browser: { name: "chrome", version: "latest" },
      device: "Local Test Machine",
      platform: { name: "Ubuntu", version: "22.04" },
    },
    customData: {
      title: "Run Information",
      data: [
        { label: "Project", value: "Mehrab" },
        { label: "Execution Start", value: new Date().toLocaleString() },
        { label: "Executed By", value: "Umair QA Automation" },
      ],
    },
  });

  console.log("🎉 HTML report generated at ./reports/html/index.html");
} catch (err) {
  console.error("❌ Report generation failed:");
  console.error(err);
  process.exit(1);
}
