
import './Platform.css'
interface PlatformItem {
  img: string;
  title: string;
  heading: string;
  desc: string;
  aos: string;
}

interface PlatformProps {
  platformData: {
    centerText: string;
    title: string;
    description: string;
    // centerText: string;
    platforms: PlatformItem[];
  };
}

const Platform = ({ platformData }: PlatformProps) => {
  return (
    <section className='cloud_platform'>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="title_box text-center" data-aos="fade-up">
              <h2 className="section_title">{platformData.title}</h2>
              <p>{platformData.description}</p>
            </div>
          </div>
          <div className="col-12">
            <div className="cloud_box">
              <div className="cloud_content">
                <figure className='circle_img'>
                  <svg xmlns="http://www.w3.org/2000/svg" width="775" height="775" viewBox="0 0 775 775" fill="none">
                    <g clipPath="url(#clip0_15990_3749)">
                      <ellipse
                        className="rotate-anticlockwise"
                        cx="387.236"
                        cy="388.114"
                        rx="352.746"
                        ry="352.657"
                        stroke="#D0D3E1"
                        strokeWidth="8.03851"
                        strokeLinecap="round"
                        strokeDasharray="0.89 20.54"
                      />
                      <g className="rotate-clockwise">

                        <path d="M683.72 388.559C683.72 552.016 551.179 684.524 387.681 684.524C224.184 684.524 91.6426 552.016 91.6426 388.559C91.6426 225.103 224.184 92.5947 387.681 92.5947C551.179 92.5947 683.72 225.103 683.72 388.559ZM169.368 388.559C169.368 509.1 267.11 606.817 387.681 606.817C508.252 606.817 605.994 509.1 605.994 388.559C605.994 268.018 508.252 170.301 387.681 170.301C267.11 170.301 169.368 268.018 169.368 388.559Z" fill="#FEB42A" />

                        <path d="M583.833 292.453C535.84 207.487 442.522 172.668 401.861 171.002L402.861 92.5342C544.439 100.531 629.326 200.99 654.322 259.466C603.13 233.877 585.666 270.295 583.833 292.453Z" fill="#1BA9E6" />
                        <path d="M399.861 606.326C487.848 603.327 562.836 529.857 584.055 484.31L655.346 517.148C589.832 648.308 464.962 685.258 401.361 684.294C445.571 647.954 419.361 617.015 399.861 606.326Z" fill="#003580" />
                        <path d="M402.36 171.002C301.376 164.505 216.889 238.474 190.893 292.952L122.404 257.966C185.894 118.024 342.37 83.5372 405.36 93.0333C357.213 123.971 384.24 158.112 402.36 171.002Z" fill="#FECF4D" />
                        <path d="M185.943 471.937C225.438 561.168 314.376 606.827 388.863 606.827L389.864 684.295C235.888 688.294 132.199 563.371 114.058 502.321C162.517 532.77 181.962 493.811 185.943 471.937Z" fill="#4C71A6" />
                        <path d="M188.147 301.59C158.899 394.912 168.897 428.898 191.394 485.875L121.903 518.861C73.4114 415.403 92.4084 323.941 116.405 269.963C121.403 327.938 169.385 313.527 188.147 301.59Z" fill="#FEBA02" />
                        <path d="M586.071 299.285C616.634 392.184 607.116 426.308 585.426 483.597L655.375 515.599C702.402 411.468 682.116 320.282 657.36 266.648C653.181 324.689 605 310.955 586.071 299.285Z" fill="#6CC7EE" />

                        <path d="M397.075 92.3555C418.89 92.3556 436.575 110.035 436.575 131.845C436.575 153.654 418.89 171.335 397.075 171.335C375.26 171.335 357.575 153.654 357.575 131.845C357.575 110.035 375.26 92.3555 397.075 92.3555Z" fill="#FECF4D" stroke="white" strokeWidth="0.413678" />
                        <ellipse cx="397.494" cy="132.263" rx="17.5546" ry="17.5501" fill="white" />

                        <path d="M621.876 242.18C643.691 242.18 661.376 259.86 661.376 281.669C661.376 303.478 643.691 321.159 621.876 321.159C600.061 321.159 582.376 303.479 582.376 281.669C582.376 259.86 600.061 242.18 621.876 242.18Z" fill="#1BA9E6" stroke="white" strokeWidth="0.413678" />
                        <ellipse cx="622.295" cy="282.086" rx="17.5546" ry="17.5501" fill="white" />

                        <path d="M154.319 242.18C176.134 242.18 193.819 259.86 193.819 281.669C193.819 303.478 176.134 321.159 154.319 321.159C132.504 321.159 114.819 303.479 114.819 281.669C114.82 259.86 132.504 242.18 154.319 242.18Z" fill="#FEBA02" stroke="white" strokeWidth="0.413678" />
                        <ellipse cx="154.738" cy="282.086" rx="17.5546" ry="17.5501" fill="white" />

                        <path d="M154.782 458.093C176.597 458.093 194.282 475.773 194.282 497.582C194.282 519.392 176.597 537.072 154.782 537.072C132.967 537.072 115.282 519.392 115.282 497.582C115.282 475.773 132.967 458.093 154.782 458.093Z" fill="#4C71A6" stroke="white" strokeWidth="0.413678" />
                        <ellipse cx="155.201" cy="498" rx="17.5546" ry="17.5501" fill="white" />

                        <path d="M397.075 606.23C418.89 606.231 436.574 623.91 436.575 645.72C436.575 667.529 418.89 685.21 397.075 685.21C375.259 685.21 357.575 667.529 357.575 645.72C357.575 623.91 375.26 606.23 397.075 606.23Z" fill="#003580" stroke="white" strokeWidth="0.413678" />
                        <ellipse cx="397.494" cy="646.137" rx="17.5546" ry="17.5501" fill="white" />

                        <path d="M621.304 458.093C643.119 458.093 660.803 475.773 660.804 497.582C660.804 519.392 643.119 537.072 621.304 537.072C599.488 537.072 581.804 519.392 581.804 497.582C581.804 475.773 599.489 458.093 621.304 458.093Z" fill="#6CC7EE" stroke="white" strokeWidth="0.413678" />
                        <ellipse cx="621.722" cy="498" rx="17.5546" ry="17.5501" fill="white" />

                      </g>
                    </g>

                    <defs>
                      <clipPath id="clip0_15990_3749">
                        <rect width="775" height="775" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                  <div className='cloud_head'> <h2 className='cloud_heading'>{platformData.centerText}</h2> </div> </figure>
                
                <div className="iconBox_grid">
                  {platformData.platforms.map((item, index) => (
                      <div className="icon_box" key={index}>
                        <div className="iconBox_content">
                          <span className="icon_img">
                            <img src={item.img} className="img-fluid" alt={item.title} />
                          </span>
                          <div className="iconBox_text" data-aos={item.aos}>
                            <h3 className="card_heading">{item.title}</h3>
                            <p>
                              <span className="bold_text">{item.heading}</span> {item.desc}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Platform