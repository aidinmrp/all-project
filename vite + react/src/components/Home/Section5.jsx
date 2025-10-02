
const Section5 = () => {
  return (
    <section>
      <div className="container mt-0">
        <div  className="flex flex-col gap-x-24 lg:flex-row   items-center  mt-8 md:mt-0">
          <div>
            <h1 className="text-3xl font-bold dark:text-white">
              لورم ایپسوم <span className="text-primary">متن ساختگی</span>
            </h1>
            <p className="text-gray-700 text-justify leading-8 mb-6 dark:text-white ">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
              استفاده از طراحان گرافیک است.
            </p>

            
            <form action="#">
                <div>
                    <label className="form-label" htmlFor="email">ایمیل :</label>
                    <input className="form-input" type="email" id="email" placeholder="ایمیل ..." />
                </div>
                <div>
                    <label className="form-label" htmlFor="text">متن پیام :</label>
                    <textarea rows={4} className="form-input" id="text" type="email" placeholder="پیام ..." ></textarea>
                </div>
                <button onClick={(e) => {e.preventDefault()}} className="btn btn-primary" type="submit">ارسال پیام</button>
            </form>
          </div>
          
          <img src="/images/img_2.png" alt="" />
        </div>
        
      </div>
    </section>
  );
};

export default Section5;
