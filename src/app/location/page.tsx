import Link from "next/link";
const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Vishal+Green+Resort+Sagni+Ghat+Kadiya+Dhamdha+Durg+Chhattisgarh";

const GOOGLE_MAPS_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.1982402977915!2d81.37828619999999!3d21.2636191!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a2919001034df29%3A0x3e9f838c834bca27!2sVishal%20Green%20Resort!5e0!3m2!1sen!2sin!4v1796301084842!5m2!1sen!2sin";


export default function LocationPage() {
  return (
    <main className="min-h-screen bg-[#0d1b16] text-white">
       
     {/* Header */}
  <section className="px-6 py-10 text-center">
      {/* Back Button */}
    <div className="text-center mt-5">
      <Link
        href="/"
        className="text-white/70 hover:text-white underline text-2xl"
      >
        ← Back to Home
      </Link>
    </div>
    <h1 className="text-3xl md:text-4xl font-bold">
      Find Our Location
    </h1>

    <p className="mt-3 text-white/70">
      Visit Vishal Green Resort and experience our hospitality.
    </p>
  </section>

  {/* Google Map */}
  <section className="max-w-6xl mx-auto px-5 pb-12">

    <div className="overflow-hidden rounded-2xl shadow-xl border border-white/10">
      <iframe
        src={GOOGLE_MAPS_EMBED}
        width="100%"
        height="450"
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        title="Vishal Green Resort Location"
      />
    </div>

    {/* Resort Address */}
    <div className="text-center mt-6">
      <h2 className="text-xl font-semibold">
        Vishal Green Resort
      </h2>

      <p className="mt-2 text-white/70">
        Sagni Ghat, Kadiya, Dhamdha, Durg, Chhattisgarh
      </p>
    </div>
  </section>
</main>
  );
}