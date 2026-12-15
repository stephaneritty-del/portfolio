export default function Portfolio() {
  return (
    <>
      <h2>The problem with stage-gate</h2>
      <p>
        Stage-gate works when you know what you are building. New services rarely do. At the first gate, the
        customer, the price and sometimes the operating model are still guesses, and the process asks you to write
        them down as plans.
      </p>

      <h2>What we changed</h2>
      <p>
        With the PMO director, I co-owned a change to the framework: every project was filtered by how much was still
        unknown. Predictable projects kept the standard path. The uncertain ones, mostly new services, came into the
        NPI portfolio I ran.
      </p>
      <figure className="route-map" aria-label="Where each project went, by uncertainty and complexity">
        <div className="route-plot">
          <span className="route-axis route-axis-y">Uncertainty ↑</span>
          <div className="route-grid">
            <div className="route-cell route-explore"><strong>Innovation layer</strong><span>Tested in small steps, stopped early or passed on</span></div>
            <div className="route-cell route-ext"><strong>Service extensions</strong><span>Standard path</span></div>
            <div className="route-cell route-hybrid"><strong>Hybrid</strong><span>Stage-gate plus discovery sprints</span></div>
            <div className="route-cell route-plan"><strong>Strategic plan projects</strong><span>Standard stage-gate</span></div>
          </div>
          <span className="route-axis route-axis-x">Complexity →</span>
        </div>
        <figcaption>
          Each project took a path set by how much was still unknown about its desirability, feasibility and viability,
          and by how complex it was.
        </figcaption>
      </figure>
      <p>
        The gates stayed. Next to them, each project ran discovery work: customer development and jobs-to-be-done
        interviews, a business model canvas, and small tests on the assumptions that would sink the project if they
        were wrong. The scope narrowed toward where the value was, or the project stopped before the large spend.
      </p>
      <figure>
        <img src="/parallel-process.jpg" alt="Business model canvas and test sprints running alongside stage-gate governance" />
        <figcaption>Discovery sprints running alongside the stage-gate.</figcaption>
      </figure>
      <p>
        We put this in place with the product executives, so gate decisions were made on tested assumptions rather
        than forecasts.
      </p>

      <h2>A layer between ideas and the PMO</h2>
      <p>
        My own projects showed the problem. The adherence marketplace had been tried twice before I picked it up, and
        just-in-time labeling only moved fast because I set up a daily steering committee with executives. Both
        succeeded, and both needed a workaround. There was no path for uncertain work.
      </p>
      <p>
        Most of the portfolio was core, incremental work. Almost nothing came from new business models or adjacent
        markets. Exploring and improving need different rules and different metrics, so instead of bending the PMO, I
        designed a layer between ideas and the PMO: an innovation management office.
      </p>
      <p>
        It handled ideas like a venture-capital portfolio. Each one was tested on desirability, feasibility and
        viability, with a decision to kill or continue after three days, three weeks and three months. Only what
        survived entered the stage-gate.
      </p>
      <p>
        I presented it to the whole team at a reorganization kick-off, and the VP of product management approved a
        pilot on the adherence marketplace. Its 20 riskiest assumptions became
        36 test cards, and the tests found two early-adopter niches: virtual pharma companies backed by venture capital,
        and brain-disease drug developers.
      </p>
      <p>
        With six leaders in four years, the layer never became an official department. I trained the project managers
        in the methods, with a playbook and five-day design sprints, and ran it inside the portfolio. Every project went through it, so risks surfaced early and
        projects reached launch faster.
      </p>

      <h2>The team</h2>
      <p>
        Five project managers ran the portfolio&apos;s projects. The employee engagement score was 88 out of 100.
      </p>

      <h2>What came out of it</h2>
      <p>
        Over four years the portfolio produced $70M of new revenue, and time to launch dropped by half. It included{' '}
        <a href="/work/adherence-marketplace">the adherence marketplace</a>,{' '}
        <a href="/work/just-in-time-labeling">just-in-time labeling</a>, direct-to-patient (DTP) and{' '}
        <a href="/work/rental-business-model">the rental model</a>.
      </p>
    </>
  );
}
