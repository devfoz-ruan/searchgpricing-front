
type PlaceProps = {
    label: string
}
export function PlaceholderChart ({label}: PlaceProps){
    
    return(<div className="bg-white p-6 rounded shadow h-64 flex items-center justify-center border border-gray-200">
      <span className="text-gray-400">{label}</span>
    </div>)
  ;
}
