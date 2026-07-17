import React, {forwardRef, useRef} from 'react';
import { Controller, Scene } from "react-scrollmagic";

const images = [
    '0',
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    '10',
    '11',
    '12',
    '13',
    '14',
    '15',
    '16',
    '17',
    '18',
    '19',
    '20',
    '21',
]

const ImageSequence = forwardRef(({ progress }, ref) => {
    let index = Math.round(progress * 1 * (images.length - 1));

            return images.map((item, i) => (
                <img key={i} style={{display: i !== index ? "none" : "block",}} src={`/scroll-animation-imgs/${item}.png`} alt="screen"/>
            ));
});


const SectionScrollAnimation = () => {
    const ref = useRef();

    return (
        <section className='main-scroll-animation'>
            <div className='container'>
                <div className='fz16'>
                    Это текст-"рыба"
                </div>
                <div className='fz36'>
                    Система мониторинга для отслеживания
                </div>
                <Controller>
                    <Scene duration="200%" triggerHook="onLeave" pin>
                        {progress => (
                            <div className='wrap-list-images' style={{ height: "100vh", position: "relative" }}>
                                <ImageSequence ref={ref} progress={progress} />
                            </div>
                        )}
                    </Scene>
                </Controller>
            </div>
        </section>
    )
}

export default SectionScrollAnimation