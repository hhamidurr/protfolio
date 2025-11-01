function Contact() {
  return (
    <div className="w-full px-4 sm:px-6 md:px-12 lg:px-16 py-16">
      {/* Title */}
      <div className="flex justify-center mb-12">
        <button className="border-4 text-2xl sm:text-3xl md:text-[29px] font-semibold text-center py-2 w-[200px] sm:w-[300px] tracking-[.30em] rounded-2xl">
          CONTACT
        </button>
      </div>

      {/* Description */}
      <div className="flex justify-center mb-8">
        <p className="text-center text-base sm:text-lg md:text-[18px] leading-relaxed max-w-3xl">
          Nulla in velit a metus rhoncus tempus. Nulla congue nulla vel sem varius
          finibus. Sed ornare sit amet lorem sed viverra. In vel urna quis libero
          viverra facilisis ut ac est.
        </p>
      </div>

      {/* Separator */}
      <div className="flex justify-center mb-12">
        <img src="/image/separatorBlack 2.svg" alt="separator" className="w-32 sm:w-40" />
      </div>

      {/* Form */}
      <div className="flex justify-center">
        <div className="w-full max-w-md sm:max-w-lg">
          <form className="grid grid-cols-1 gap-6">
            <input
              className="border-b-2 sm:border-b-2 md:border-b-2 lg:border-b-4 border-l-2 lg:border-l-4 py-2 px-3 outline-none"
              type="text"
              placeholder="ENTER YOUR NAME*"
            />
            <input
              className="border-b-2 sm:border-b-2 md:border-b-2 lg:border-b-4 border-l-2 lg:border-l-4 py-2 px-3 outline-none"
              type="email"
              placeholder="ENTER YOUR EMAIL*"
            />
            <input
              className="border-b-2 sm:border-b-2 md:border-b-2 lg:border-b-4 border-l-2 lg:border-l-4 py-2 px-3 outline-none"
              type="text"
              placeholder="PHONE NUMBER"
            />
            <textarea
              className="border-b-2 sm:border-b-2 md:border-b-2 lg:border-b-4 border-l-2 lg:border-l-4 py-2 px-3 h-40 outline-none resize-none"
              placeholder="YOUR MESSAGE*"
            ></textarea>
            <button
              type="submit"
              className="w-full sm:w-1/2 mx-auto py-3 px-6 text-lg sm:text-xl font-semibold border-2 rounded-lg hover:bg-black hover:text-white transition"
            >
              SUBMIT
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
