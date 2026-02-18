import React from 'react'
import ImageCard from '../components/ImageCard'

const Gallery = () => {
  return (
    <div className='h-auto p-10 flex flex-col justify-baseline items-center flex-wrap'>
        <div>
        <span className="text-pink-500 p-1 rounded uppercase">
          Gallery
        </span>
        <h1 className="text-6xl font-extrabold">
          Some great moments
        </h1>
        </div>
        <div className=' w-full flex flex-wrap justify-center items-center gap-3 mt-10'>
            <ImageCard imagelink='https://scontent.fccu27-3.fna.fbcdn.net/v/t39.30808-6/633137833_1997419434507309_4777002008600256134_n.jpg?stp=c0.160.1143.1143a_dst-jpg_s206x206_tt6&_nc_cat=104&ccb=1-7&_nc_sid=50ad20&_nc_ohc=VcYnSVrmrLEQ7kNvwFiJIoU&_nc_oc=Adn6TTX5GyZ3CqLpP0YSYhi63idqjFDlWt1JXAu_CUmDwLwA4RqQvQNXLOWCaVqLC4kFW7SkS8gcx5ivG8dbzHMo&_nc_zt=23&_nc_ht=scontent.fccu27-3.fna&_nc_gid=OYA29umztBJMCU7eSd9mGA&oh=00_Afs29vKKRK-ZnDVtwcv0wAjKYAE4UxFOX3RXRnQpPYNl0A&oe=699A3EAA'/>
            <ImageCard imagelink='https://scontent.fccu27-2.fna.fbcdn.net/v/t39.30808-6/631470377_1992714914977761_120107413964756091_n.jpg?stp=c0.243.1067.1067a_dst-jpg_s206x206_tt6&_nc_cat=107&ccb=1-7&_nc_sid=50ad20&_nc_ohc=Ybf__nhZeoEQ7kNvwGihCCi&_nc_oc=Adk5YYKF9NMK2Cv2Nt8rwNdYXgIAPU9y7Kcc2RZlK-3w-EcNkk7xtA1Ni39Itwx8XWvReYJokSP3FZhlD2B1ffVO&_nc_zt=23&_nc_ht=scontent.fccu27-2.fna&_nc_gid=OYA29umztBJMCU7eSd9mGA&oh=00_AfvOZb-V7J586omSP2yiS9LizJDw1MSSrtK_Aok-Ig3vvw&oe=699A4263'/>
            <ImageCard imagelink='https://scontent.fccu20-1.fna.fbcdn.net/v/t39.30808-6/616028108_1977241313191788_742623205059313514_n.jpg?stp=c0.506.1260.1260a_dst-jpg_s206x206_tt6&_nc_cat=108&ccb=1-7&_nc_sid=50ad20&_nc_ohc=NRMvI1OIVhcQ7kNvwHfG4Ej&_nc_oc=AdlM7THb3C3Chsr7Bwkr4xDufSrKAssCRpoR7YujPQqgXnH_dUqbY1YDGnOeoDz5lD4n8guDQbrhMEC0AiL-Rgok&_nc_zt=23&_nc_ht=scontent.fccu20-1.fna&_nc_gid=6rifvYY6Klh4pxrr0HwKkg&oh=00_Afux4xIdm6fUhkkk9NYEp5Lb4LxxL3TV0qecmEshjl_JgA&oe=699A2CF0'/>
            <ImageCard imagelink='https://scontent.fccu27-3.fna.fbcdn.net/v/t39.30808-6/617797824_1975577510024835_6834870344408917090_n.jpg?stp=c0.480.1260.1260a_dst-jpg_s206x206_tt6&_nc_cat=100&ccb=1-7&_nc_sid=50ad20&_nc_ohc=fElQFBqShQ4Q7kNvwHQVUS9&_nc_oc=AdnX7cnRG6G6qb26vlfKK1vQNQMIEVEU_DL0D0x22GjHC6JfkOgeyKBOoTnjpyKF3OEw2VbzACyyAko1rvR5Z4wG&_nc_zt=23&_nc_ht=scontent.fccu27-3.fna&_nc_gid=8NFINHbWiOapwP9Re1bjUQ&oh=00_AfuRo27uFskDgORdXGyCxlYB8nD9-jhHphC_tfMwyjyHhA&oe=699A4284'/>
            <ImageCard imagelink='https://scontent.fccu27-2.fna.fbcdn.net/v/t39.30808-6/581950605_1923363261912927_273488987235906405_n.jpg?stp=c0.179.1059.1059a_dst-jpg_s206x206_tt6&_nc_cat=111&ccb=1-7&_nc_sid=50ad20&_nc_ohc=VSB7zRn-AvAQ7kNvwH8E5_R&_nc_oc=AdmKPa6cwGXpe-q36B97jOnwuJ0aQXE9r3o7ExTdCUlEhWVyERZUk2fIOGrYz8ChZmNCW6lySYK9hnHbBxIb1PQ2&_nc_zt=23&_nc_ht=scontent.fccu27-2.fna&_nc_gid=bZc6jaVggcA51zo3xjViIg&oh=00_AfsPRIWQIIyz-pXgVc3Pe4R9Dz6cNYlgtmwBAxxk-w6nIQ&oe=699A468A'/>
            <ImageCard imagelink='https://scontent.fccu27-1.fna.fbcdn.net/v/t39.30808-6/549656163_1875685640014023_3817308214205088807_n.jpg?stp=c0.554.1373.1373a_dst-jpg_s206x206_tt6&_nc_cat=106&ccb=1-7&_nc_sid=50ad20&_nc_ohc=4Ah5WQoYE40Q7kNvwGqExqY&_nc_oc=AdlKPrdWksRnZ7wOMWLleaNfLXJ96vj5vOxOYoUp3rAlLud0L6xXgZxQ9qeWzIteAjCe8qn5GAs7OvGgfChZIaf5&_nc_zt=23&_nc_ht=scontent.fccu27-1.fna&_nc_gid=2EmFNF11DNw6a5MG8sZl5A&oh=00_AftLKLVuo-0R5xnsMVBL2VADMDkN2MnPkpMgFYstcPYPMg&oe=699A4BFB'/>
            <ImageCard imagelink='https://scontent.fccu27-3.fna.fbcdn.net/v/t39.30808-6/534608940_1847845902797997_7594879144582482385_n.jpg?stp=c0.329.1050.1050a_dst-jpg_s206x206_tt6&_nc_cat=102&ccb=1-7&_nc_sid=50ad20&_nc_ohc=_pA3T-THBYoQ7kNvwFgVL8S&_nc_oc=AdmhB8p4-WSUnfsgbRRAcAIbVlWXiR-PGb6hY6p1Gqq8FCRJj8ERPux_515GNiAHKdYhj14bw82tPR_5OPXy_rvS&_nc_zt=23&_nc_ht=scontent.fccu27-3.fna&_nc_gid=N2HWUKgvuQnzRyo02BHK_g&oh=00_AfsEjm3ks1VkY6zY70v8NDX5cmMG_yHqoF4wSh15R0EpFw&oe=699A3327'/>
            <ImageCard imagelink='https://scontent.fccu27-1.fna.fbcdn.net/v/t39.30808-6/520331573_1823941225188465_8076639775532053556_n.jpg?stp=c0.436.1080.1080a_cp6_dst-jpg_s206x206_tt6&_nc_cat=106&ccb=1-7&_nc_sid=50ad20&_nc_ohc=oX2wEvUWFKUQ7kNvwFYfP6W&_nc_oc=AdlCcnoyY18-OOhUMgYHaQuN97t5QeTvWMpiuV76aAUJ3vF0cojcztc6FEUdnCJyv_wB6wpXIwATGnYnZvESugfk&_nc_zt=23&_nc_ht=scontent.fccu27-1.fna&_nc_gid=0OCr6iz0hcZRoLk2StNwzQ&oh=00_AfsT_j_xRZFVRdLLJ0czzpKzSuJHPQHio9oEOVQ1kUw3Ew&oe=699A3D9F'/>
            <ImageCard imagelink='https://scontent.fccu27-2.fna.fbcdn.net/v/t39.30808-6/508364263_1796815771234344_2762386137610741472_n.jpg?stp=c0.237.1250.1250a_dst-jpg_s206x206_tt6&_nc_cat=107&ccb=1-7&_nc_sid=50ad20&_nc_ohc=E6Pj5XqAyZQQ7kNvwFLaZD2&_nc_oc=AdnpNx5kWGs_zBXSWCUFfwXBo2sjEhnRAdOoLByX3qvy6Za4wRcwj4PT8qJKxx22-Oxdn4r-aNIGrbtK648IKpXN&_nc_zt=23&_nc_ht=scontent.fccu27-2.fna&_nc_gid=Kpb_u4stW1YlR2mmVcFpVw&oh=00_AftbPei_nHfCSKnkB1urLCEtPEdZ8u2pIYcez8Hwlia-mg&oe=699A4282'/>
            <ImageCard imagelink='https://scontent.fccu27-3.fna.fbcdn.net/v/t39.30808-6/495307409_1767636784152243_2075036383151687348_n.jpg?stp=c0.185.720.720a_dst-jpg_s206x206_tt6&_nc_cat=102&ccb=1-7&_nc_sid=50ad20&_nc_ohc=aOoSolVCnmIQ7kNvwErHXMx&_nc_oc=Adn_bozDAUWTk_xSbiPj2TB0xkBCQlQBzuvwlO3QSDKWLSiC_3ZD1_NPVlucar5091tJKFWdWLGMp7HrC8bqI2Ti&_nc_zt=23&_nc_ht=scontent.fccu27-3.fna&_nc_gid=kMukTHRGkW_4K-wne6j9DA&oh=00_Afs43xRDwwzLAe3ooyS8mRMfdVk6x30u00NOFQoBiVT4Qg&oe=699A58C0'/>
            <ImageCard imagelink='https://scontent.fccu27-3.fna.fbcdn.net/v/t39.30808-6/491285070_1748721099377145_678441279250097003_n.jpg?stp=c0.426.1260.1260a_dst-jpg_s206x206_tt6&_nc_cat=100&ccb=1-7&_nc_sid=50ad20&_nc_ohc=69bEnyqmIc8Q7kNvwG6Ymyq&_nc_oc=AdmLYKcbA0fb-xgwzYc_teDBuyPbsNfd4j3L2LaDdc4eDOsR0P_QK8YLI7UpS_fpCmGES7RRRCfTMiOLjFBA5Bj1&_nc_zt=23&_nc_ht=scontent.fccu27-3.fna&_nc_gid=na3dWSIox5_fmdEp-Zkm0Q&oh=00_AftKWpnmn4BJuseADwE0-Jkf2jPGGUX1AKsn2H5hNeH8MQ&oe=699A4200'/>
            <ImageCard imagelink='https://scontent.fccu27-2.fna.fbcdn.net/v/t39.30808-6/484123816_1722423652006890_1790654406074068678_n.jpg?stp=c0.287.1177.1177a_dst-jpg_s206x206_tt6&_nc_cat=111&ccb=1-7&_nc_sid=50ad20&_nc_ohc=qQpTc_7yw9gQ7kNvwGaxqHu&_nc_oc=AdnekUGpepsD521BZr5RCoxr8-9DYPlVorW2kvrMnVv3gvH0P0Z7qc8S8qk9vBiXQF7UFj8UQSTCXDsShCB8EGja&_nc_zt=23&_nc_ht=scontent.fccu27-2.fna&_nc_gid=iMSaM-MFoROIW99Nwne1qg&oh=00_AfsEoLWrIQeM7G-s6025VUcOpm4mF7zseEtbmOhN5vwVMw&oe=699A39D6'/>
        </div>
    </div>
  )
}

export default Gallery