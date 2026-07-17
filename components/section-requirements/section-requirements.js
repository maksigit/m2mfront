import React, {useState} from 'react';
import CountUp from 'react-countup';
import {Waypoint} from 'react-waypoint';

const SectionRequirements = ({t}) => {

    let [shouldPlay, updatePlayState] = useState(false);

    let handleEnterViewport = function () {
        updatePlayState(true);
    }
    let handleExitViewport = function () {
        // updatePlayState(false);
    }

return (
    <section className='main-requirements'>
        <div className='container'>
            <div className='fz16 animate-text animation-text-bottom'>{t('In numbers')}</div>
            <div className='fz36 animate-text animation-text-bottom'>{t('Nadiyna')}</div>
            <Waypoint
                onEnter={handleEnterViewport}
                onLeave={handleExitViewport}
            >
                <ul className='list-capabilities animate-text animation-text-bottom'>
                    <li>
                        <div className='fz36'>
                            <CountUp end={shouldPlay ? 2700 : 0}/>
                        </div>
                        <div className='fz18'>{t('A lot dev')}</div>
                    </li>
                    <li>
                        <div className='fz36'>
                            <CountUp end={shouldPlay ? 150 : 0}/>
                        </div>
                        <div className='fz18'>{t('Use in country')}</div>
                    </li>
                    <li>
                        <div className='fz36'>
                            <CountUp end={shouldPlay ? 2300000 : 0}/>+
                        </div>
                        <div className='fz18'>{t('Create ob')}
                        </div>
                    </li>
                    <li>
                        <div className='fz36'>
                            <CountUp end={shouldPlay ? 2300 : 0}/>+
                        </div>
                        <div className='fz18'>{t('Integrator')}
                        </div>
                    </li>
                </ul>
            </Waypoint>
        </div>

    </section>
)
}

export default SectionRequirements