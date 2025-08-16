export default function SpecsTable({phone}){
  return (
    <table className="w-full text-sm">
      <tbody>
        <tr><td className="font-medium">OS</td><td>{phone.os}</td></tr>
        <tr><td className="font-medium">Display</td><td>{phone.displaySize} - {phone.displayType}</td></tr>
        <tr><td className="font-medium">CPU</td><td>{phone.cpu}</td></tr>
        <tr><td className="font-medium">RAM / Storage</td><td>{phone.ram}GB / {phone.storage}GB</td></tr>
        <tr><td className="font-medium">Battery</td><td>{phone.battery} mAh</td></tr>
        <tr><td className="font-medium">Cameras</td><td>{phone.mainCamera} | Selfie: {phone.selfieCamera}</td></tr>
        <tr><td className="font-medium">Price</td><td>{phone.price ? '$' + phone.price : '—'}</td></tr>
      </tbody>
    </table>
  )
}

