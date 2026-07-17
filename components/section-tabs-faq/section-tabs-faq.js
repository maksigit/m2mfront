import React, {useState} from 'react';
import {useTranslation} from "react-i18next";
import SliderOverflow from "../slider-overflow";
import {
    Accordion,
    AccordionItem,
    AccordionItemButton,
    AccordionItemHeading,
    AccordionItemPanel
} from "react-accessible-accordion";


const SectionTabsFaq = ({videos, toggleForm, allSolutions}) => {

    const [indexMarker, setIndex] = useState(0);
    const {t} = useTranslation();

    const onToggleOpen = (e) => {
        setIndex(+e.target.getAttribute('id'));
    };

    const arrOffice = [
        {
            index: 0,
            case: 'Keys1',
        },
        {
            index: 1,
            case: 'Keys2',
        },
        {
            index: 2,
            case: 'Keys3',
        },
        {
            index: 3,
            case: 'Keys4',
        }
    ]

    const items = [
        {
            title: 'Satellite monitoring system Wialon Local',
            desc: [
                'Wialon Local',
                'The system is suitable for'
            ],
            titleList: "Possibilities Wialon Local",
            list: [
                'Online monitoring of objects',
                'Flexible reporting system',
                'Fuel consumption accounting',
                'Analysis of driving behavior',
                'Routing service',
                'Notification system',
                'Convenient administration',
                'KPI reports in Dashboard',
                'Working with tachograph data',
            ]
        },
        {
            title: 'Vehicle monitoring system Wialon Hosting',
            desc: [
                'Wialon Hosting is a SaaS',
                'Wialon Hosting is stored and administered'
            ],
            titleList: 'Possibilities Wialon Hosting',
            list: [
                'Online monitoring of objects',
                'Flexible reporting system',
                'Fuel consumption accounting',
                'Analysis of driving behavior',
                'Routing service',
                'Notification system',
                'Convenient administration',
                'KPI reports in Dashboard',
                'Working with tachograph data',
            ]
        },
        {
            title: "GPS and Glonass - what is the difference? What's better?",
            desc: [
                'The main difference between GPS systems and Glonass',
                'The Glonass system is a navigation system owned'],
        },
        {
            title: 'Fuel control in transport - how best to organize control?',
            desc: [
                'To date, many different means have been created',
                'If it is not possible to install a fuel level'],
        },
        {
            title: 'What are the expenses awaiting me after purchasing the tracker?',
            desc: [
                'You will pay a monthly fee for using'],
        },
        {
            title: 'Work in roaming. In which countries can the Overseer system be used?',
            desc: [
                'GPS signals can be received in almost any'],
        },
        {
            title: 'How to log in from a mobile device or tablet?',
            desc: [
                'Browser version of Overseer monitoring system'],
        },
        {
            title: 'What does the abbreviation mean mpFCS, AbsFCS, InsFCS, FLS?',
            list: [
                'mpFCS - pulse fuel consumption sensor.',
                'AbsFCS - absolute fuel consumption sensor.',
                'InsFCS - instantaneous fuel consumption sensor.',
                'FLS - fuel level sensor.'
            ],
        },
        {
            title: 'What is the difference between mpFCS, AbsFCS, InsFCS?',
            desc: [
                'The type of sensor sensor and settings'],
        },
        {
            title: 'What cards are used in the Overseer monitoring system?',
            desc: [
                'Overseer uses cards Google, OpenStreetMap, Yandex, Visicom, VebGIS and Luxena.',
            ],
        },
        {
            title: 'How do you comply with your warranty obligations?',
            desc: [
                'One of our priorities is high-quality customer',
                'In the event of a malfunction, an employee',
                'Clients of Teko Trade can contact the technical'],
        },
    ]

    return (
        <section className='tabs'>
            <div className='container'>
                <div className='fz16 animate-text animation-text-bottom'>FAQ</div>
                <div className='fz36 animate-text animation-text-bottom'>Найдите ответы на многие воросы</div>

                <SliderOverflow
                    t={t}
                    arrOffice={arrOffice}
                    onToggleOpen={onToggleOpen}
                    indexMarker={indexMarker}
                    videos={videos}
                />

                {indexMarker === 0 && <div className={'tabs-info-faq'}>
                    <Accordion allowZeroExpanded allowMultipleExpanded>
                        {items.map((item, i) => (
                            <AccordionItem key={i}>
                                <AccordionItemHeading>
                                    <AccordionItemButton className='fz18'>
                                    <span>
                                        {t(item.title)}
                                    </span>
                                        <svg width="22" height="22" viewBox="0 0 22 22" fill="none"
                                             xmlns="http://www.w3.org/2000/svg">
                                            <path d="M17.875 8.25L11 15.125L4.125 8.25" stroke="#647698"
                                                  strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    </AccordionItemButton>
                                </AccordionItemHeading>
                                <AccordionItemPanel>
                                    {item.desc && <ul className='list-desc'>{item.desc.map((item, i) => {
                                            return <li key={i} dangerouslySetInnerHTML={{__html: t(item)}}
                                                       className='fz16'/>
                                        }
                                    )}</ul>}
                                    {item.titleList && <div className='fz16'>{t(item.titleList)}</div>}
                                    {item.list && <ul className='list'>{
                                        item.list.map((item, i) => {
                                                return <li key={i} className='fz16'>{t(item)}</li>
                                            }
                                        )}</ul>}
                                </AccordionItemPanel>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
                }

            </div>
        </section>

    );
}

export default SectionTabsFaq;
