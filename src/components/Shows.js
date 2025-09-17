import React from 'react'
import Show from './Show'

const Shows = () => {
    const data = [
        {
            name: 'Prasad',
            role: 'Node Developer',
            path: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@like_202006280402.png,lx-24,ly-617,w-29,l-end:l-text,ie-MTg4LjFLIExpa2Vz,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00433664-xkbgpxqwrt-portrait.jpg'
        },
        {
            name: 'Prasad',
            role: 'Node Developer',
            path: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@like_202006280402.png,lx-24,ly-617,w-29,l-end:l-text,ie-MTg4LjFLIExpa2Vz,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00433664-xkbgpxqwrt-portrait.jpg'
        },
        {
            name: 'Prasad',
            role: 'Node Developer',
            path: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@like_202006280402.png,lx-24,ly-617,w-29,l-end:l-text,ie-MTg4LjFLIExpa2Vz,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00433664-xkbgpxqwrt-portrait.jpg'
        },
        {
            name: 'Prasad',
            role: 'Node Developer',
            path: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@like_202006280402.png,lx-24,ly-617,w-29,l-end:l-text,ie-MTg4LjFLIExpa2Vz,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00433664-xkbgpxqwrt-portrait.jpg'
        },
        {
            name: 'Prasad',
            role: 'Node Developer',
            path: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@like_202006280402.png,lx-24,ly-617,w-29,l-end:l-text,ie-MTg4LjFLIExpa2Vz,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00433664-xkbgpxqwrt-portrait.jpg'
        }

    ]


    return (
        <div className='shows'>
            <h1>Lets Welcome To the Shows</h1>
            {
                data.map((show) => {
                    return(
                        <Show path={show.path} name={show.name} role={show.role} />
                    )
                })
            }

        </div>
    )
}

export default Shows