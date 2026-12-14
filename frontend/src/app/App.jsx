// import { useState, useEffect } from 'react'
// import axios from "axios"

import './App.css'


// const dummyUrls = [
//   {
//     _id: "1",
//     originalUrl: "https://www.amazon.in/s?k=dancing+cactus&i=toys&s=exact-aware-popularity-rank&ds=v1%3Ab%2BSw44ZvzhORklnWYW%2F09u9IzkAIAkk8r5Zql%2Fs3nso&_encoding=UTF8&_encoding=UTF8&content-id=amzn1.sym.b8899ac9-602c-49de-a4d4-9b889f6889d0&crid=3MRAAI2ZAPWM6&pd_rd_r=8b0cb029-bb54-4c28-81f6-f2b616a1e8f4&pd_rd_w=hBCOq&pd_rd_wg=wDI9d&pf_rd_p=b8899ac9-602c-49de-a4d4-9b889f6889d0&pf_rd_r=9FP1P0DKH9QT8JXZ5G0V&qid=1779019626&sprefix=dancing+cact%2Ctoys%2C280&ref=pd_hp_d_r_atf_unk",
//     shortCode: "IUSJDF",
//     clicks: 9
//   },
//   {
//     _id: "2",
//     originalUrl: "https://www.amazon.in/s?k=dancing+cactus&i=toys&s=exact-aware-popularity-rank&ds=v1%3Ab%2BSw44ZvzhORklnWYW%2F09u9IzkAIAkk8r5Zql%2Fs3nso&_encoding=UTF8&_encoding=UTF8&content-id=amzn1.sym.b8899ac9-602c-49de-a4d4-9b889f6889d0&crid=3MRAAI2ZAPWM6&pd_rd_r=8b0cb029-bb54-4c28-81f6-f2b616a1e8f4&pd_rd_w=hBCOq&pd_rd_wg=wDI9d&pf_rd_p=b8899ac9-602c-49de-a4d4-9b889f6889d0&pf_rd_r=9FP1P0DKH9QT8JXZ5G0V&qid=1779019626&sprefix=dancing+cact%2Ctoys%2C280&ref=pd_hp_d_r_atf_unk",
//     shortCode: "IUSJDF",
//     clicks: 5
//   },
//   {
//     _id: "3",
//     originalUrl: "https://www.amazon.in/s?k=dancing+cactus&i=toys&s=exact-aware-popularity-rank&ds=v1%3Ab%2BSw44ZvzhORklnWYW%2F09u9IzkAIAkk8r5Zql%2Fs3nso&_encoding=UTF8&_encoding=UTF8&content-id=amzn1.sym.b8899ac9-602c-49de-a4d4-9b889f6889d0&crid=3MRAAI2ZAPWM6&pd_rd_r=8b0cb029-bb54-4c28-81f6-f2b616a1e8f4&pd_rd_w=hBCOq&pd_rd_wg=wDI9d&pf_rd_p=b8899ac9-602c-49de-a4d4-9b889f6889d0&pf_rd_r=9FP1P0DKH9QT8JXZ5G0V&qid=1779019626&sprefix=dancing+cact%2Ctoys%2C280&ref=pd_hp_d_r_atf_unk",
//     shortCode: "IUSJDF",
//     clicks: 4
//   },
// ]

// function App() {

//   const [ urls, setUrls ] = useState(dummyUrls)
//   const [ inputValue, setInputValue ] = useState("")
//   const [ currentUrl, setCurrentUrl ] = useState(null)


//   async function fetchUrls() {

//     const response = await axios.get("http://localhost:5173/api/url")

//     const responseData = response.data

//     setUrls(responseData.data.urls)

//     console.log(responseData)

//   }

//   async function createShortUrl() {

//     const response = await axios.post("http://localhost:5173/api/url", {
//       url: inputValue
//     })

//     setCurrentUrl({
//       originalUrl: response.data.data.originalUrl,
//       shortCode: response.data.data.shortCode
//     })

//     fetchUrls()

//   }

//   async function deleteUrl(id) {
//     await axios.delete(`http://localhost:5173/api/url/${id}`)

//     fetchUrls()
//   }

//   useEffect(() => {
//     fetchUrls()
//   }, [])

//   return (
//     <main className='p-10 flex flex-col gap-4' >
//       <div className='w-full max-w-4xl p-2 flex gap-2' >
//         <input
//           type="text"
//           placeholder='Enter Long URL'
//           value={inputValue}
//           className='border rounded w-full p-2'
//           onChange={(e) => { setInputValue(e.target.value) }}
//         />
//         <button
//           className='rounded p-2 bg-orange-600 text-white cursor-pointer'
//           onClick={createShortUrl}
//         >Shorten</button>
//       </div>
//       <div className='w-full max-w-4xl p-2 ' ></div>
//       <div className='w-full max-w-4xl p-2 flex flex-col gap-2' >
//         {
//           urls.map(url => {
//             return (
//               <div className='border border-neutral-200 p-2 flex gap-8 justify-evenly items-center' >
//                 <a href={`http://localhost:3000/${url.shortCode}`} target='_blank' >{url.shortCode}</a>
//                 <p className='truncate' >{url.originalUrl}</p>
//                 <p>{url.clicks}</p>
//                 <div className='flex gap-2' >
//                   <button className='p-2 rounded bg-orange-600 text-white cursor-pointer' >COPY</button>
//                   <button
//                     onClick={() => deleteUrl(url._id)}
//                     className='p-2 rounded bg-orange-600 text-white cursor-pointer' >DELETE</button>
//                 </div>
//               </div>
//             )
//           })
//         }

//       </div>
//     </main>
//   )
// }

// export default App


import { useState, useEffect } from 'react'
import axios from "axios"



const dummyUrls = [
  {
    _id: "1",
    originalUrl: "https://www.amazon.in/s?k=dancing+cactus&i=toys&s=exact-aware-popularity-rank&ds=v1%3Ab%2BSw44ZvzhORklnWYW%2F09u9IzkAIAkk8r5Zql%2Fs3nso&_encoding=UTF8&_encoding=UTF8&content-id=amzn1.sym.b8899ac9-602c-49de-a4d4-9b889f6889d0&crid=3MRAAI2ZAPWM6&pd_rd_r=8b0cb029-bb54-4c28-81f6-f2b616a1e8f4&pd_rd_w=hBCOq&pd_rd_wg=wDI9d&pf_rd_p=b8899ac9-602c-49de-a4d4-9b889f6889d0&pf_rd_r=9FP1P0DKH9QT8JXZ5G0V&qid=1779019626&sprefix=dancing+cact%2Ctoys%2C280&ref=pd_hp_d_r_atf_unk",
    shortCode: "IUSJDF",
    clicks: 9
  },
  {
    _id: "2",
    originalUrl: "https://www.amazon.in/s?k=dancing+cactus&i=toys&s=exact-aware-popularity-rank&ds=v1%3Ab%2BSw44ZvzhORklnWYW%2F09u9IzkAIAkk8r5Zql%2Fs3nso&_encoding=UTF8&_encoding=UTF8&content-id=amzn1.sym.b8899ac9-602c-49de-a4d4-9b889f6889d0&crid=3MRAAI2ZAPWM6&pd_rd_r=8b0cb029-bb54-4c28-81f6-f2b616a1e8f4&pd_rd_w=hBCOq&pd_rd_wg=wDI9d&pf_rd_p=b8899ac9-602c-49de-a4d4-9b889f6889d0&pf_rd_r=9FP1P0DKH9QT8JXZ5G0V&qid=1779019626&sprefix=dancing+cact%2Ctoys%2C280&ref=pd_hp_d_r_atf_unk",
    shortCode: "IUSJDF",
    clicks: 5
  },
  {
    _id: "3",
    originalUrl: "https://www.amazon.in/s?k=dancing+cactus&i=toys&s=exact-aware-popularity-rank&ds=v1%3Ab%2BSw44ZvzhORklnWYW%2F09u9IzkAIAkk8r5Zql%2Fs3nso&_encoding=UTF8&_encoding=UTF8&content-id=amzn1.sym.b8899ac9-602c-49de-a4d4-9b889f6889d0&crid=3MRAAI2ZAPWM6&pd_rd_r=8b0cb029-bb54-4c28-81f6-f2b616a1e8f4&pd_rd_w=hBCOq&pd_rd_wg=wDI9d&pf_rd_p=b8899ac9-602c-49de-a4d4-9b889f6889d0&pf_rd_r=9FP1P0DKH9QT8JXZ5G0V&qid=1779019626&sprefix=dancing+cact%2Ctoys%2C280&ref=pd_hp_d_r_atf_unk",
    shortCode: "IUSJDF",
    clicks: 4
  },
]

function shortUrl(url) {
  return `http://localhost:3000/${url.shortCode}`
}

function CopyButton({ link }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 1800)
    return () => clearTimeout(timer)
  }, [copied])

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
    } catch {
      setCopied(false)
      window.prompt("Clipboard access is blocked. Copy this link manually:", link)
    }
  }

  return (
    <button
      type="button"
      onClick={copyLink}
      aria-live="polite"
      className="min-w-24 cursor-pointer rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium transition hover:bg-zinc-100"
    >
      {copied ? 'Copied!' : 'Copy'}
    </button>
  )
}

function App() {

  const [ urls, setUrls ] = useState(dummyUrls)
  const [ inputValue, setInputValue ] = useState("")
  const [ currentUrl, setCurrentUrl ] = useState(null)


  async function fetchUrls() {

    const response = await axios.get("http://localhost:5173/api/url")

    const responseData = response.data

    setUrls(responseData.data.urls)

    console.log(responseData)

  }

  async function createShortUrl() {

    const response = await axios.post("http://localhost:5173/api/url", {
      url: inputValue
    })

    setCurrentUrl({
      originalUrl: response.data.data.originalUrl,
      shortCode: response.data.data.shortCode
    })

    fetchUrls()

  }

  async function deleteUrl(id) {
    await axios.delete(`http://localhost:5173/api/url/${id}`)

    fetchUrls()
  }

  useEffect(() => {
    fetchUrls()
  }, [])

  return (
    <main className="min-h-screen bg-[#f6f6f3] px-4 pb-16 font-sans text-zinc-950 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <header className="flex items-center gap-2 py-7 sm:py-9">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-orange-500 text-white">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current stroke-[2.5]" strokeLinecap="round">
              <path d="M10 7l2-2a5 5 0 0 1 7 7l-2 2M14 17l-2 2a5 5 0 0 1-7-7l2-2M9 15l6-6" />
            </svg>
          </span>
          <span className="text-2xl font-bold tracking-tight">Linklet</span>
        </header>

        <section className="relative isolate overflow-hidden rounded-3xl bg-[#1c1c1e] p-5 text-white sm:p-10">
          <div aria-hidden="true" className="absolute -right-8 -top-6 -z-10 hidden h-56 w-80 -rotate-[32deg] md:block">
            <div className="absolute left-0 top-12 h-28 w-48 rounded-full border-[26px] border-orange-500" />
            <div className="absolute right-0 top-12 h-28 w-48 rounded-full border-[26px] border-orange-200" />
            <div className="absolute left-0 top-12 h-28 w-48 rounded-full border-[26px] border-orange-500 [clip-path:inset(50%_0_0_0)]" />
          </div>
          <h1 className="mt-2 text-4xl font-semibold tracking-tighter sm:text-5xl">
            Shorten a link<span className="text-orange-500">.</span>
          </h1>
          <div className="mt-8 flex flex-col gap-2 rounded-2xl bg-white p-2 shadow-lg focus-within:ring-4 focus-within:ring-orange-400/50 sm:mt-12 sm:flex-row">
            <input
              type="text"
              aria-label="Long URL"
              placeholder="Paste your long URL here"
              value={inputValue}
              className="min-w-0 flex-1 rounded-xl bg-white px-3 py-3 text-zinc-900 outline-none placeholder:text-zinc-500"
              onChange={(e) => { setInputValue(e.target.value) }}
            />
            <button
              className="flex cursor-pointer items-center justify-center gap-4 rounded-xl bg-orange-500 px-6 py-3 font-semibold text-zinc-950 transition hover:bg-orange-400 focus-visible:outline-orange-700 active:scale-95"
              onClick={createShortUrl}
            >
              Shorten
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 12h16m-7-7 7 7-7 7" />
              </svg>
            </button>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="mb-4 flex items-center gap-3 text-xl font-semibold tracking-tight">
            Your links
            <span className="rounded-full bg-zinc-200 px-2.5 py-0.5 text-sm text-zinc-700">{urls.length}</span>
          </h2>
          <div className="divide-y divide-zinc-100 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
            {urls.map(url => (
              <div key={url._id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-5 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:gap-8 sm:px-6">
                <div className="min-w-0">
                  <a href={shortUrl(url)} target="_blank" className="inline-flex max-w-full items-center gap-1 font-semibold hover:text-orange-700 hover:underline">
                    <span className="truncate">{url.shortCode}</span>
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-none stroke-orange-600 stroke-2">
                      <path d="M5 19 19 5M6 5h13v13" />
                    </svg>
                  </a>
                  <p className="mt-1 truncate text-sm text-zinc-500" title={url.originalUrl}>{url.originalUrl}</p>
                </div>
                <p className="rounded-full bg-orange-50 px-3 py-1 text-sm font-medium tabular-nums text-orange-800">
                  {url.clicks} {url.clicks === 1 ? 'click' : 'clicks'}
                </p>
                <div className="col-span-2 flex items-center gap-2 sm:col-span-1">
                  <CopyButton link={shortUrl(url)} />
                  <button
                    onClick={() => deleteUrl(url._id)}
                    aria-label={`Delete ${url.shortCode}`}
                    title="Delete"
                    className="cursor-pointer rounded-lg p-2.5 text-zinc-500 transition hover:bg-red-50 hover:text-red-600"
                  >
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-[1.8]" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

export default App