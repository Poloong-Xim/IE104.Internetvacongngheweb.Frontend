function Main_Menu(){
    return(
        <>
        <div className="img-slider">
            <h1 className="Arrow">←</h1>
            <img src="./src/assets/introductory_Image.png" className="img-left" alt="Intro"/>
            <img src="./src/assets/introductory_Image_2.png" className="intro-Img" alt="Intro"/>
            <img src="./src/assets/introductory_Image_3.png" className="img-right" alt="Intro"/>
            <h1 className="Arrow">→</h1>
        </div>

            <div className="Pagenation">
            <svg width="20" height="20">
                <circle cx="10" cy="10" r="10" stroke-width="4" fill="gray"/>
            </svg>

            <svg width="20" height="20">
                <circle cx="10" cy="10" r="10" stroke-width="4" fill="gray"/>
            </svg>

            <svg width="20" height="20">
                <circle cx="10" cy="10" r="10" stroke-width="4" fill="gray"/>
            </svg>

            <svg width="20" height="20">
                <circle cx="10" cy="10" r="10" stroke-width="4" fill="gray"/>
            </svg>
            </div>
        </>
    );
}

export default Main_Menu