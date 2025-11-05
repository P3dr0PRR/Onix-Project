import React, { useState } from "react";

const App = () => {
  const [version, setVersion] = useState(0);

  const versions = [
    {
      Versão: "Onix MT",
      Motor: "Motor 1.0 aspirado",
      Câmbio: "Câmbio Manual de 6 marchas",
      Airbags: "6 airbags",
      Imagem: "/mt.webp",
    },

    {
      Versão: "Onix MT Turbo",
      Motor: "Motor 1.0 turbo",
      Câmbio: "Câmbio Manual de 6 marchas",
      Airbags: "6 airbags",
      Imagem: "/mtTurbo.avif",
    },

    {
      Versão: "Onix AT Turbo",
      Motor: "Motor 1.0 turbo",
      Câmbio: "Câmbio Automático de 6 marchas",
      Airbags: "6 airbags",
      Imagem: "/atTurbo.webp",
    },

    {
      Versão: "OnixLT Turbo",
      Motor: "Motor 1.0 turbo",
      Câmbio: "Câmbio Automático de 6 marchas",
      Airbags: "6 airbags",
      "Painel de instrumentos": "Painel de instrumentos digital de 8",
      "Camêra de ré": "Digital",
      Rodas: "Rodas de aço High-Vent de 15” e calotas com design exclusivo.",
      Imagem: "/ltTurbo.webp",
    },

    {
      Versão: "OnixLTZ Turbo",
      Motor: "Motor 1.0 turbo",
      Farois:
        " Faróis dianteiros Full-LED com luz de condução diurna integrada",
      Bancos: "Bancos com revestimento premium",
      "Ar condicionado": "Ar-condicionado digital automático",
      Câmbio: "Câmbio Automático de 6 marchas",
      Airbags: "6 airbags",
      "Painel de instrumentos": "Painel de instrumentos digital de 8",
      "Camêra de ré": "Digital",
      Rodas: "Rodas de aço High-Vent de 15” e calotas com design exclusivo",
      Imagem: "/ltzTurbo.jpg",
    },

    {
      Versão: "OnixPremier Turbo",
      Motor: "Motor 1.0 turbo",
      Farois:
        " Faróis dianteiros Full-LED com luz de condução diurna integrada",
      Carregador: "Carregador de celular por indução",
      Bancos: "Bancos com revestimento premium",
      "Ar condicionado": "Ar-condicionado digital automático",
      Câmbio: "Câmbio Automático de 6 marchas",
      Airbags: "6 airbags",
      "Painel de instrumentos": "Painel de instrumentos digital de 8",
      "Camêra de ré": "Digital",
      Rodas: "Rodas de aço High-Vent de 15” e calotas com design exclusivo",
      Imagem: "/Premier.jpg",
    },

    {
      Versão: "OnixRS Turbo",
      Motor: "Motor 1.0 turbo",
      Farois:
        " Faróis dianteiros Full-LED com luz de condução diurna integrada",
      Carregador: "Carregador de celular por indução",
      Bancos: "Bancos com revestimento premium",
      "Ar condicionado": "Ar-condicionado digital automático",
      Câmbio: "Câmbio Automático de 6 marchas",
      Airbags: "6 airbags",
      "Painel de instrumentos":
        "Painel de instrumentos digital de 8, Chevrolet MyLink com Tela LCD sensível ao toque de 11",
      "Camêra de ré": "Digital",
      Rodas: "Rodas de liga leve de 16” com design exclusivo",
      Imagem: "/rs.webp",
    },
  ];
  return (
    <div className="min-h-screen bg-stone-950 pb-16">
      <header className="bg-stone-950 flex justify-start items-center px-4 py-1">
        <img src="/react.png" alt="React Logo" className="h-6 w-6 mr-4" />
      </header>
      {/*Start section*/}
      {version === 0 && (
        <section className="text-lg text-center">
          <img
            src="/onix.png"
            alt="Onix"
            className="mx-auto md:h-96 md:mb-10"
          />
        </section>
      )}

      {/*Version buttons section*/}
      {version === 0 && (
        <section className="text-lg text-center my-6">
          <div className="p-4 md:p-0 gap-4 md:gap-2 flex flex-col md:flex-row items-center justify-evenly md:justify-center">
            <div className="flex gap-2 ">
              <button
                onClick={() => setVersion(1)}
                className="rounded-md p-2 bg-stone-600 hover:bg-stone-500 transform hover:scale-105 transition"
              >
                Onix Mt
              </button>
              <button
                onClick={() => setVersion(2)}
                className="rounded-md p-2 bg-stone-600 hover:bg-stone-500 transform hover:scale-105 transition"
              >
                Onix Mt Turbo
              </button>
              <button
                onClick={() => setVersion(3)}
                className="rounded-md p-2 bg-stone-600 hover:bg-stone-500 transform hover:scale-105 transition"
              >
                Onix AT Turbo
              </button>
              <button
                onClick={() => setVersion(4)}
                className="rounded-md p-2 bg-stone-600 hover:bg-stone-500 transform hover:scale-105 transition"
              >
                Onix LT Turbo
              </button>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setVersion(5)}
                className="rounded-md p-2 bg-stone-600 hover:bg-stone-500 transform hover:scale-105 transition"
              >
                Onix LTZ Turbo
              </button>
              <button
                onClick={() => setVersion(6)}
                className="rounded-md p-2 bg-stone-600 hover:bg-stone-500 transform hover:scale-105 transition"
              >
                Onix Premiere Turbo
              </button>
              <button
                onClick={() => setVersion(7)}
                className="rounded-md p-2 bg-stone-600 hover:bg-stone-500 transform hover:scale-105 transition"
              >
                Onix RS Turbo
              </button>
            </div>
          </div>
        </section>
      )}

      {/*version section*/}
      {versions.map((item, index) =>
        version === index + 1 ? (
          <section key={index} className="text-lg text-center my-6">
            <div className="p-4 md:p-0 gap-4 md:gap-2 flex flex-col  items-center justify-evenly md:justify-center">
              <div className="flex flex-col gap-2 bg-stone-800 p-4 rounded-md text-white">
                <h1 className="">Uau, voce escolheu o {item.Versão}!</h1>
                <img
                  src={item.Imagem}
                  alt={item.Versão}
                  className="mx-auto md:h-64 md:mb-10 rounded-md"
                />
                <h2 className="">
                  Este é o modelo que você escolheu, o
                  <span className="font-bold underline mx-1">
                    {item.Versão}
                  </span>
                  e aqui estão algumas de suas caracteristicas
                </h2>
                <h3 className="text-xl font-semibold border-y-2">
                  Ele possui:
                </h3>
                <ul className="text-left list-disc list-inside">
                  {item.Motor?.trim() && <li>{item.Motor}</li>}
                  {item.Farois?.trim() && <li>{item.Farois}</li>}
                  {item.Carregador?.trim() && <li>{item.Carregador}</li>}
                  {item.Bancos?.trim() && <li>{item.Bancos}</li>}
                  {item["Ar condicionado"]?.trim() && (
                    <li>{item["Ar condicionado"]}</li>
                  )}
                  {item.Câmbio?.trim() && <li>{item.Câmbio}</li>}
                  {item.Airbags?.trim() && <li>{item.Airbags}</li>}
                  {item["Painel de instrumentos"]?.trim() && (
                    <li>{item["Painel de instrumentos"]}</li>
                  )}
                  {item["Camêra de ré"]?.trim() && (
                    <li>{item["Camêra de ré"]}</li>
                  )}
                  {item.Rodas?.trim() && <li>{item.Rodas}</li>}
                </ul>
              </div>
              <div className="flex items-center justify-center mt-2 md:mt-0">
                <button
                  onClick={() => setVersion(0)}
                  className="rounded-md p-2 bg-stone-600 hover:bg-stone-500 transform hover:scale-105 transition h-fit self-start md:self-center"
                >
                  Olhar outras versões
                </button>
              </div>
            </div>
          </section>
        ) : null
      )}

      {/*Footer section*/}
      <footer className="bg-stone-800 flex justify-center items-center px-4 py-1 fixed bottom-0 w-full">
        <p className="text-stone-200">&copy; Pedro Paulo</p>
      </footer>
    </div>
  );
};

export default App;
