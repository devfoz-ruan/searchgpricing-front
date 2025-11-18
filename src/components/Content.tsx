type contentType = {
    children: React.ReactNode
}
export function Content({children}: contentType){
    return (
        <>
            <div className="flex ml-16 md:ml-0 p-5 text-black items-start overflow-y-auto w-full">
                {children}
            </div>
        </>
    )
 
}