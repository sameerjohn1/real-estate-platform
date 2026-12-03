import logo from "./assets/logo.png";

const App = () => {
  return (
    <div className="min-h-screen bg-[#F7F4ED] px-6 py-10 text-[#123A35]">
      <main className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-5xl flex-col items-center justify-center text-center">
        <header className="mb-8 flex items-center gap-4">
          <img
            src={logo}
            alt="Real Estate Platform property mark"
            className="h-20 w-20 object-contain"
          />
          <span className="border-l border-[#D5A660] pl-4 text-left text-xl font-semibold tracking-wide">
            Real Estate Platform
          </span>
        </header>
        <section className="max-w-xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-[#B58A45]">
            Property discovery
          </p>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
            Find a place that feels like yours.
          </h1>
          <p className="mx-auto mt-5 max-w-md text-base leading-7 text-[#45625E]">
            Explore thoughtfully selected homes and discover the next place to
            begin.
          </p>
        </section>
      </main>
    </div>
  );
};

export default App;
