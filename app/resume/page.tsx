export default function ResumePage() {
  return (
    <div className="page-fade flex flex-col items-center gap-8 py-20">
      <div className="max-w-4xl w-full text-center">
        <h1 className="text-4xl font-semibold">Resume</h1>
        <p className="mt-4 opacity-90">Brenda Viviana Murillo</p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href="/B.Murillo-MLResume.pdf"
            download
            className="inline-flex items-center justify-center rounded-xl border border-white/40 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
          >
            Download Resume (PDF)
          </a>
          <a
            href="/B.Murillo-MLResume.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-xl border border-white/40 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
          >
            View in New Tab
          </a>
        </div>

        <div className="mt-8">
          <object
            data="/B.Murillo-MLResume.pdf#toolbar=0&navpanes=0&view=FitH"
            type="application/pdf"
            className="w-full rounded-xl"
            style={{ height: "85vh" }}
            aria-label="Brenda Murillo resume PDF preview"
          >
            <p className="p-6 opacity-90">
              Your browser can&rsquo;t display the embedded PDF.{" "}
              <a href="/B.Murillo-MLResume.pdf" download className="underline">
                Download the resume (PDF)
              </a>{" "}
              instead.
            </p>
          </object>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm opacity-90">
          <a href="mailto:bmurillo3@csub.edu" className="underline">
            bmurillo3@csub.edu
          </a>
          <a
            href="https://github.com/brendaMurillo"
            target="_blank"
            rel="noreferrer"
            className="underline"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/brenda-murillo-760465225/"
            target="_blank"
            rel="noreferrer"
            className="underline"
          >
            LinkedIn
          </a>
          <a
            href="https://bmurillo-portfolio.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="underline"
          >
            Portfolio
          </a>
        </div>
      </div>
    </div>
  );
}
