
export default function ResumePage() {
  return (
    <div className="page-fade flex flex-col items-center gap-10 py-20">
      <section className="card-white max-w-4xl w-full text-center">
        <h1 className="text-4xl font-semibold">Resume</h1>
        <p className="mt-4 opacity-90">Brenda Murillo</p>
        <p className="mt-1 text-sm opacity-80">Palmdale, CA | (661) 234-1964</p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href="/B.Murillo-MLResume.pdf"
            download
            className="inline-flex items-center justify-center rounded-xl bg-[#1e4078] px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
          >
            Download Resume (PDF)
          </a>
          <a
            href="/B.Murillo-MLResume.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-xl border border-[#1e4078] px-5 py-2.5 text-sm font-medium text-[#1e4078] transition hover:bg-[#1e4078]/10"
          >
            View in New Tab
          </a>
        </div>

        <div className="mt-8">
          <object
            data="/B.Murillo-MLResume.pdf"
            type="application/pdf"
            className="w-full rounded-xl border border-black/10"
            style={{ height: "80vh" }}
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
      </section>

      <section className="card-white max-w-4xl w-full">
        <h2 className="text-2xl font-semibold text-center">
          Technical Skills
        </h2>

        <div className="mt-6 grid gap-6">
          <div>
            <h3 className="text-xl font-medium">Programming</h3>
            <p className="mt-2 opacity-90">
              Python, C, Java, JavaScript, TypeScript, SQL, R, PHP
            </p>
          </div>

          <div>
            <h3 className="text-xl font-medium">
              Machine Learning &amp; Data Science
            </h3>
            <p className="mt-2 opacity-90">
              scikit-learn, XGBoost, pandas, NumPy, feature engineering, model
              tuning, model evaluation, statistical analysis
            </p>
          </div>

          <div>
            <h3 className="text-xl font-medium">AI</h3>
            <p className="mt-2 opacity-90">
              Computer Vision, LLMs, RAG, Agentic AI, LangGraph, Chroma,
              Multimodal AI
            </p>
          </div>

          <div>
            <h3 className="text-xl font-medium">Databases &amp; Development</h3>
            <p className="mt-2 opacity-90">
              PostgreSQL, MySQL, MongoDB, Supabase, React Native, Git/GitHub,
              Gradio
            </p>
          </div>
        </div>
      </section>

      <section className="card-white max-w-4xl w-full">
        <h2 className="text-2xl font-semibold text-center">Education</h2>

        <div className="mt-6 space-y-8">
          <div>
            <h3 className="text-xl font-medium">
              California State University, Bakersfield
            </h3>
            <p className="mt-2 opacity-90">
              Bachelor of Science, Computer Science | GPA: 3.65/4.0
            </p>
            <p className="opacity-90">
              Bakersfield, CA | Expected May 2027
            </p>
            <p className="mt-2 opacity-90 leading-relaxed">
              Leadership: Vice President, Robotics Club | MESA Mentor
            </p>
            <p className="mt-2 opacity-90 leading-relaxed">
              Relevant Coursework: Database Systems, Computer Networks, Software
              Engineering, Operating Systems, Computer Architecture I &amp; II,
              Algorithm Analysis, Data Structures, Linear Algebra
            </p>
          </div>
        </div>
      </section>

      <section className="card-white max-w-4xl w-full">
        <h2 className="text-2xl font-semibold text-center">
          Experience
        </h2>

        <div className="mt-6 space-y-8">
          <div>
            <h3 className="text-xl font-medium">
              Let&rsquo;s Talk &mdash; AI/Software Developer
            </h3>
            <p className="mt-2 opacity-90">
              Industry-Sponsored Senior Capstone | Remote | August 2026 &ndash;
              Present
            </p>
            <ul className="mt-3 list-disc pl-6 opacity-90 leading-relaxed">
              <li>
                Developing a communication app for co-parents coordinating
                custody-related matters, with messaging, authentication, and
                family account linking using React Native, TypeScript, Supabase,
                and PostgreSQL.
              </li>
              <li>
                Building a chatbot that helps users find relevant legal
                information through responses grounded in curated legal sources
                (LLM/RAG workflows).
              </li>
              <li>
                Building an AI message-review feature that checks drafts against
                communication guidelines and flags wording that may escalate
                conflict before sending.
              </li>
              <li>
                Implementing PostgreSQL Row Level Security and immutable message
                history to protect private conversations and support auditable
                records.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-medium">
              Handshake AI &mdash; AI Data Evaluator
            </h3>
            <p className="mt-2 opacity-90">Remote | February 2026 &ndash; Present</p>
            <ul className="mt-3 list-disc pl-6 opacity-90 leading-relaxed">
              <li>
                Evaluate text, image, and audio datasets to improve machine
                learning training quality.
              </li>
              <li>
                Validate annotations and identify inconsistencies to support
                high-quality AI model development.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-medium">
              Data Analyst Workshop &mdash; Data Analyst Trainee
            </h3>
            <p className="mt-2 opacity-90">Lancaster, CA | June 2026</p>
            <ul className="mt-3 list-disc pl-6 opacity-90 leading-relaxed">
              <li>
                Built 10+ interactive Tableau and Excel dashboards; used SQL and
                Python to clean, validate, aggregate, and analyze datasets for
                trends and decision-making.
              </li>
              <li>
                Analyzed a 5,811-record air-quality and health dataset using
                pandas, NumPy, and SciPy; performed missing-value, duplicate,
                and IQR outlier checks.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="card-white max-w-4xl w-full">
        <h2 className="text-2xl font-semibold text-center">Projects</h2>

        <div className="mt-6 space-y-8">
          <div>
            <h3 className="text-xl font-medium">
              Vehicle Emissions Secondary Analysis
            </h3>
            <p className="mt-2 opacity-90">Independent Research Project</p>
            <ul className="mt-3 list-disc pl-6 opacity-90 leading-relaxed">
              <li>
                Performed exploratory analysis on 43,000+ vehicle records to
                examine relationships among emissions variables using
                descriptive statistics, correlation analysis, chi-square tests,
                and linear regression.
              </li>
              <li>
                Built Excel histograms and distribution charts to communicate
                emission patterns and variability.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-medium">
              Adaptive and Explainable Ball Tracking
            </h3>
            <p className="mt-2 opacity-90">IEEE MIUCC 2026 | Co-author</p>
            <ul className="mt-3 list-disc pl-6 opacity-90 leading-relaxed">
              <li>
                Co-authored computer-vision research on TonyPi humanoid-robot
                tracking; evaluated performance under changing lighting and
                distance conditions using CLAHE, LAB segmentation, contour
                validation, motion stability, and confidence-based decisions.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-medium">
              Predicting Employee Turnover Using Machine Learning
            </h3>
            <p className="mt-2 opacity-90">
              Research Project | Manuscript in Preparation
            </p>
            <ul className="mt-3 list-disc pl-6 opacity-90 leading-relaxed">
              <li>
                Developed and compared Logistic Regression, Random Forest, and
                XGBoost models on 15,000+ employee records after preprocessing,
                feature engineering, and hyperparameter tuning.
              </li>
              <li>
                Evaluated model performance with ROC-AUC, precision, recall,
                F1-score, and confusion matrices.
              </li>
            </ul>
            <a
              href="https://github.com/brendaMurillo/predicting-employee-turnover"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block underline font-medium"
            >
              View GitHub Repository
            </a>
          </div>

          <div>
            <h3 className="text-xl font-medium">
              Ripeness Bench &mdash; Computer Vision &amp; Agentic AI
            </h3>
            <p className="mt-2 opacity-90">Collaborative Project</p>
            <ul className="mt-3 list-disc pl-6 opacity-90 leading-relaxed">
              <li>
                Developed an integrated vision system using detection, ripeness,
                and recommendation agents; integrated Raspberry Pi image
                capture, a web interface, and scan-result logging for system
                evaluation.
              </li>
            </ul>
            <a
              href="https://github.com/brendaMurillo/agenticFruitDetection"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block underline font-medium"
            >
              View GitHub Repository
            </a>
          </div>

          <div>
            <h3 className="text-xl font-medium">
              AWS Academy Machine Learning Foundations
            </h3>
            <p className="mt-2 opacity-90">Independent Course</p>
            <ul className="mt-3 list-disc pl-6 opacity-90 leading-relaxed">
              <li>
                Developing an Amazon SageMaker pipeline covering forecasting,
                computer vision, NLP, and generative AI.
              </li>
              <li>
                Applying ML concepts to data preparation, model development,
                evaluation, and deployment.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
