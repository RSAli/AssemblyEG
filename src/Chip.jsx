import clsx from 'clsx'

export default function Chip({ language, isLost, }) {
    return (
        <span 
            className={clsx("chip", (isLost > 0) && "lost")} 
            style={{ backgroundColor: language.backgroundColor, color: language.color }}
        >
                {language.name}
        </span>
    )
}