import "./ProblemSolution.css"

export interface ProblemSolutionItem {
  id: string;
  label: string;
  problem: string;
  solution: string;
}

export interface ProblemSolutionDataType {
  title: string;
  description: string;
  tabs: ProblemSolutionItem[];
}

interface ProblemSolutionProps {
  problemSolutionData: ProblemSolutionDataType;
}
const ProblemSolution: React.FC<ProblemSolutionProps> = ({ problemSolutionData }) => {
   return (
      <section className="problem_solution">
         <div className="container">
            <div className="row g-3 g-4 gy-lg-3 gx-lg-5 justify-content-between">
               <div className="col-12">
                  <div className="title_box text-center" data-aos="fade-up">
                     <h2 className="section_title">{problemSolutionData.title}</h2>
                     <p>{problemSolutionData.description}</p>
                  </div>
               </div>
               <div className="col-12 col-md-7 col-lg-6 col-xl-5 col-xxl-4">
                  <div className="csmt_tab" data-aos="fade-up">
                     <ul className="nav nav-tabs" id="myTab" role="tablist">
                       {problemSolutionData.tabs.map((item, index) => (
                           <li className="nav-item" role="presentation" key={item.id}>
                           <button
                              className={`nav-link ${index === 0 ? "active" : ""}`}
                              id={item.id}
                              data-bs-toggle="tab"
                              data-bs-target={`#${item.id}_pane`}
                              type="button"
                              role="tab"
                           >
                              <span className="arw_icon">
                                 <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                 <path d="M7.91464 5.0625L11.8921 9.03997L7.91464 13.0174L7.11914 12.222L10.3011 9.03997L7.11914 5.85799L7.91464 5.0625Z" fill="#212529" />
                                 </svg>
                              </span>
                              <span className="tab_text">
                                 <b>Problem {index + 1}</b> : {item.label}
                              </span>
                           </button>
                           </li>
                        ))}
                     </ul>
                  </div>
               </div> 
               <div className="col-12 col-md-5 col-lg-6 col-xl-6">
                  <div className="csmt_tab"  data-aos="fade-up">
                     <div className="tab-content" id="myTabContent">
                         {problemSolutionData.tabs.map((item, index) => (
                           <div
                           key={item.id}
                           className={`tab-pane fade ${index === 0 ? "show active" : ""}`}
                           id={`${item.id}_pane`}
                           role="tabpanel"
                           >
                           <div className="tab_content">
                              <div className="tab_item">
                                 <h5 className="card_heading">The Problem :</h5>
                                 <p>{item.problem}</p>
                              </div>
                              <div className="tab_item">
                                 <h5 className="card_heading">Our Fix :</h5>
                                 <p>{item.solution}</p>
                              </div>
                           </div>
                           </div>
                        ))}
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   )
}

export default ProblemSolution