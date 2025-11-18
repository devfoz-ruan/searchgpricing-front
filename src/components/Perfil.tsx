type UserProfileProps = {
  name: string;
  photoUrl: string;
  cpf: string;
  email: string;
  position: string;
  company: string;
};

export function Perfil({ name, photoUrl, cpf, email, position, company }: UserProfileProps) {
  return (
    <div className="flex justify-center mt-12 w-full">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
        {/* Foto */}
        <div className="flex justify-center">
          <img
            src={photoUrl}
            alt={name}
            className="w-32 h-32 rounded-full object-cover border-4 border-yellow-400"
          />
        </div>

        {/* Nome */}
        <h1 className="text-2xl font-bold text-darkblue text-center mt-4">{name}</h1>

        {/* Cargo e Empresa */}
        <p className="text-gray-500 text-center mt-1">{position} - {company}</p>

        {/* Campos do Perfil */}
        <div className="mt-6 space-y-4">
          <ProfileField label="CPF" value={cpf} />
          <ProfileField label="E-mail" value={email} />
        </div>

        {/* Botão Editar */}
        <div className="mt-6 flex justify-center">
          <button className="px-6 py-2 bg-yellow-400 text-white rounded-lg hover:bg-yellow-500 transition">
            Editar Perfil
          </button>
        </div>
      </div>
    </div>
  );
}

function ProfileField({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-gray-400 text-sm">{label}</span>
      <span className="text-gray-900 font-medium">{value}</span>
    </div>
  );
}
