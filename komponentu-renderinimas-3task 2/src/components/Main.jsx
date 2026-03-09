import avatar from "../assets/Homer.png"

export default function Main() {
    return (
        <>
        <main className="flex-1 bg-yellow-300 p-5">
            <div className="bg-white p-5">
                <section className="bg-purple-800 p-5">
                    <div className="bg-white p-5 text-gray-700 space-y-1">
                <p>Prerequisite to get started <strong>react.js</strong></p>
                <p> HTML </p>
                <p> CSS </p>
                <p> JavaScript </p>
                <p>3 + 2 = 5</p>
                <p>I am Homer Simpson. I am 200 years old. I love React and thank you for joining 30 Days Of React challenge.</p>
            
            </div>
            </section>
            <section className="mt-2 bg-blue-800 p-5">
                <div className=" bg-white p-5">
                    <div className="w-40 h-40 rounded-full overflow-hidden bg-white">
                        <img src={avatar} alt="avatar" className="avatar-img"/>
                    </div>
                    <p className="mt-4 text-xl text-gray-700 ml-4">Homer Simpson</p>

                </div>

            </section>

            </div>
        </main>
        </>
    )
}