const articles = [


    {
      "id": 1,
      "title": "The Evolution of Distributed Systems in Modern Computing",
      "image":"https://imgs.search.brave.com/T8JX136vZ4KFproKN8YeqXyh2kqIWCOw6sQ7dhof8dw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zMy5j/b2ludGVsZWdyYXBo/LmNvbS9zdG9yYWdl/L3VwbG9hZHMvdmll/dy9iZjI4ODE2ODMx/ZmZhMGFlNjUwYWUx/MDQ5NmZkYWVjNy5w/bmc",
      "category":"Technology",
      "content": "Distributed systems have undergone a massive transformation since the early days of client-server architecture. In the current landscape, the shift toward microservices and serverless computing has redefined how we perceive scalability and fault tolerance. At its core, a distributed system consists of multiple autonomous computers that appear to the user as a single coherent system. This abstraction is achieved through complex middleware and consensus protocols like Paxos or Raft, which ensure that data remains consistent across geographically dispersed nodes. One of the primary challenges in this field is the CAP theorem, which states that a distributed data store can only provide two out of three guarantees: Consistency, Availability, and Partition Tolerance. As we move into 2026, the rise of edge computing is pushing these systems even further, requiring low-latency synchronization at the network's periphery. Developers must now balance the trade-offs between 'strong consistency' and 'eventual consistency' to build applications that are both responsive and reliable under heavy global loads."
    },
    {
      "id": 2,
      "title": "The Impact of Quantum Computing on Traditional Cryptography",
      "image":"https://media.geeksforgeeks.org/wp-content/uploads/20240806125242/Architecture-Styles-in-Distributed-Systems.webp",
      "category":"Technology",
      "content": "Quantum computing represents a fundamental shift in computational power, posing a significant threat to modern encryption standards like RSA and ECC. These traditional cryptographic methods rely on the mathematical difficulty of factoring large prime numbers or solving discrete logarithm problems—tasks that a classical computer would take trillions of years to complete. However, Shor’s algorithm, running on a sufficiently powerful quantum computer, could theoretically break these codes in a matter of minutes. This looming 'quantum apocalypse' has spurred the rapid development of Post-Quantum Cryptography (PQC). PQC focuses on mathematical problems that are thought to be resistant to quantum attacks, such as lattice-based cryptography, code-based cryptography, and multivariate polynomial equations. The transition to these new standards is not just a software update; it requires a complete overhaul of digital certificates, secure communication protocols, and hardware security modules. Organizations are currently in a race to implement 'quantum agility,' ensuring their systems can switch to new algorithms as soon as they are standardized by bodies like NIST."
    },
    {
      "id": 3,
      "title": "Sustainable Urban Planning: The Rise of 15-Minute Cities",
      "image":"https://media.geeksforgeeks.org/wp-content/uploads/20240806125242/Architecture-Styles-in-Distributed-Systems.webp",
      "category":"Technology",
      "content": "The concept of the 15-minute city is an urban planning philosophy that aims to improve the quality of life by ensuring that all essential human needs—work, housing, food, health, and education—are within a 15-minute walk or bike ride from any point in the city. This model seeks to reduce carbon emissions by minimizing the reliance on private automobiles and promoting active transportation. Implementing this requires a radical shift in zoning laws, moving away from separated residential and commercial districts toward mixed-use developments. Critics often argue that this model could lead to gentrification or social 'bubbles,' but proponents point to successful implementations in cities like Paris and Barcelona as evidence of increased social cohesion and local economic growth. The integration of smart city technology, such as real-time transit tracking and automated waste management, further enhances the efficiency of these urban ecosystems. By prioritizing people over cars, 15-minute cities aim to create resilient, sustainable environments that can adapt to the challenges of climate change and rapid urbanization."
    },
    {
      "id": 4,
      "title": "The Role of Synthetic Biology in the Future of Medicine",
      "image":"https://media.geeksforgeeks.org/wp-content/uploads/20240806125242/Architecture-Styles-in-Distributed-Systems.webp",
      "category":"Technology",
      "content": "Synthetic biology is a multidisciplinary field that applies engineering principles to biology, allowing scientists to design and construct new biological parts, devices, and systems. This is not merely genetic modification; it is the rewriting of the code of life to perform specific functions. In the medical field, synthetic biology is paving the way for 'living medicines'—engineered bacteria or cells that can detect and treat diseases within the human body. For instance, CAR-T cell therapy involves reprogramming a patient's own immune cells to recognize and attack cancer cells with surgical precision. Beyond oncology, researchers are working on synthetic gene circuits that can regulate insulin production in real-time for diabetic patients or produce rare pharmaceutical compounds within yeast vats, drastically reducing costs and environmental impact. As the cost of DNA synthesis continues to drop, the potential for personalized medicine grows, though it brings with it profound ethical questions regarding biosecurity and the definition of 'natural' life. The next decade will likely see the first generation of fully synthetic organisms designed to solve some of humanity's most pressing health crises."
    }

  ]

  const categories = [
    {
      "id": 1,
      "name": "Technology",
      "image":"https://imgs.search.brave.com/71hTHtV59YnbR4H9DvFGOBKpYFA0VghMn7mNUIYK7a0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9mcmVl/cmFuZ2VzdG9jay5j/b20vdGh1bWJuYWls/LzE0MDUwMy90ZWNo/bm9sb2d5LWJhY2tn/cm91bmQtLWNsb3Vk/LWNvbXB1dGluZy0t/YWkuanBn",
    },
    {
      "id": 2,
      "name": "Science",
      "image":"https://imgs.search.brave.com/tUluBCqYIQsOoQgTOP1WY88nVqnl2C9t3adT-WI9Jf4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNzIv/NzE1LzQ2OC9zbWFs/bC9jb2xvcmZ1bC1j/aGVtaWNhbC1zb2x1/dGlvbnMtaW4tbGFi/b3JhdG9yeS1nbGFz/c3dhcmUtb24tYnJp/Z2h0LWJva2VoLWJh/Y2tncm91bmQtZm9y/LXNjaWVuY2UtY29u/Y2VwdC1mcmVlLXBo/b3RvLmpwZWc",
    },
    {
      "id": 3,
      "name": "Health",
      "image":"https://imgs.search.brave.com/emVf3bINiYUtV20X9Flrk_LyBOTm3EUsBHekbTqunbI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMzgv/MDAwLzE1MS9zbWFs/bC9haS1nZW5lcmF0/ZWQtcmVkLWhlYXJ0/LXdpdGgtc3RldGhv/c2NvcGUtaGVhcnQt/aGVhbHRoLWhlYWx0/aC1pbnN1cmFuY2Ut/Y29uY2VwdC13b3Js/ZC1oZWFydC1kYXkt/d29ybGQtaGVhbHRo/LWRheS13b3JsZC1o/eXBlcnRlbnNpb24t/ZGF5LXBob3RvLmpw/Zw",
    },
    {
      "id": 4,
      "name": "Politics",
      "image":"https://imgs.search.brave.com/QWyiZd9LxHRMsnTn_lv8VSHZhtAdLv4VfxFrBe2ygi4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9wb2xp/dGljcy1nb3Zlcm5t/ZW50LXJlZmVyZW5k/dW0tZGVtb2NyYWN5/LXZvdGUtY29uY2Vw/dC03OTA5MTM2MC5q/cGc",
    },
    {
      "id": 5,
      "name": "Culture",
      "image":"https://imgs.search.brave.com/dcsYJNJOE0gFNko13_IJDQzYAzJFdec3pTd_SAqHmDs/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTM4/OTg1MTQwMi9waG90/by9zb2xpZGFyaXR5/LmpwZz9zPTYxMng2/MTImdz0wJms9MjAm/Yz1UTEhPWlJybzV4/RHp2RkFSaDZQbW9l/UWZoVzE2bUhSelpJ/VWxRMHljUHJnPQ",
    },{
      "id": 6,
      "name": "Entertainment",
      "image":"https://imgs.search.brave.com/EEdLJyUqsl6QpbsCnRpYLaPJV6dhQ9CcTC5EnBwiANM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzA5LzgwLzgxLzA4/LzM2MF9GXzk4MDgx/MDg0NV9HQjVhNk9S/cERya3lMT0FQYXp0/cTRuU2NDRkJBUGh1/YS5qcGc",
    },
  {
      "id": 7,
      "name": "Sports",
      "image":"https://imgs.search.brave.com/XsLx7FXqslrdi3wnRLZTktHUvfhvhcOrMB9G4KwiRyQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTg2/MTU3MTYxL3Bob3Rv/L3Nwb3J0cy1lcXVp/cG1lbnQtZGV0YWls/LmpwZz9zPTYxMng2/MTImdz0wJms9MjAm/Yz11U1FaemdtbFJG/bTRrRDZVZmwxWTVk/RHJIcWZmZVJfVVdN/RExvSHNzWXA0PQ",}
  ]

  const intro = {
    "id": 1,
    "title": "The Digital Echo: Why Your Voice is the Most Important Tool You Own",
    "content": "In an era of endless scrolling and passive consumption, the act of content generation is a radical form of self-assertion. We often tell ourselves that 'everything has already been said,' but that is a fundamental misunderstanding of why we write. Writing a blog isn't just about sharing information; it’s about documenting a perspective that only you possess. Whether you are a student, a developer, or a researcher exploring the depths of AI, your journey is a unique data point in the human experience. By hitting 'Publish,' you aren't just posting text; you are building a digital lighthouse that attracts like-minded collaborators and opportunities. The best way to master a complex topic is to explain it to someone else; when you write, you move from merely knowing a concept to truly owning it. Your blog becomes your living 'Proof of Work,' showcasing how you solve problems and how your curiosity drives your growth. Stop waiting for the 'perfect' idea. The world doesn't need more perfect content; it needs more authentic voices. Helping even one person solve a tiny, specific bug is enough of a reason to start. The internet is a vast library, but it has a missing chapter: yours. Every time you hesitate to write, you leave that chapter blank.",
    "image":"https://i.ibb.co.com/tMRGK0Py/Gemini-Generated-Image-9vab0w9vab0w9vab.png"
  }


  export {categories,intro,articles}