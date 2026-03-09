import reactIcon from "../assets/react.svg"
export default function Header() {
    return (
        <>
        <header className="bg-emerald-500 text-black p-5">
            <div className="bg-sky-300 p-5">
        <h1 className="text-5xl font-extralight">Welcome to 30 Days of React</h1>
        <div className="mt-6 space-y-1 text-gray-800">
            <p className="text-xl flex items-center gap-2">Geting Started React
            <img src={reactIcon} alt="reactIcon" className="w-5 h-5" />
            </p>
            <p className="text-lg">JavaScript Library</p>
            <p className="text-base">Homer Simpson</p>
            <p className="text-sm text-gray-700">Feb 22, 2026</p>
        </div>
        </div>
        </header>
        </>
    )
}