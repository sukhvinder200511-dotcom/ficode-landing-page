import { useState } from 'react'
import { motion } from 'framer-motion'
import { Section, Heading } from '../components/ui'

// [label, devicon path]. Items without a path show their first letter.
const groups = {
  'Frontend Development': [
    ['React.js', 'react/react-original'], ['Next.js', 'nextjs/nextjs-original'], ['Vue.js', 'vuejs/vuejs-original'],
    ['Angular', 'angular/angular-original'], ['HTML', 'html5/html5-original'], ['CSS3', 'css3/css3-original'],
    ['JavaScript', 'javascript/javascript-original'], ['TypeScript', 'typescript/typescript-original'],
    ['Three.js', 'threejs/threejs-original'], ['Svelte', 'svelte/svelte-original'], ['Tailwind CSS', 'tailwindcss/tailwindcss-original'], ['Redux', 'redux/redux-original'],
  ],
  'Backend Development': [
    ['Node.js', 'nodejs/nodejs-original'], ['Python', 'python/python-original'], ['.NET', 'dot-net/dot-net-original'],
    ['Java', 'java/java-original'], ['Spring', 'spring/spring-original'], ['PHP', 'php/php-original'],
    ['Laravel', 'laravel/laravel-original'], ['Go', 'go/go-original'], ['Ruby', 'ruby/ruby-original'], ['Express', 'express/express-original'],
  ],
  'Mobile App Development': [
    ['Flutter', 'flutter/flutter-original'], ['React Native', 'react/react-original'], ['Android', 'android/android-original'],
    ['iOS', 'apple/apple-original'], ['Swift', 'swift/swift-original'], ['Kotlin', 'kotlin/kotlin-original'],
  ],
  'Artificial Intelligence & Machine Learning': [
    ['OpenAI'], ['LangChain'], ['TensorFlow', 'tensorflow/tensorflow-original'], ['PyTorch', 'pytorch/pytorch-original'],
    ['Keras', 'keras/keras-original'], ['Scikit-learn', 'scikitlearn/scikitlearn-original'], ['Pandas', 'pandas/pandas-original'], ['NumPy', 'numpy/numpy-original'],
  ],
  'Vector Databases & RAG': [
    ['Pinecone'], ['Weaviate'], ['Qdrant'], ['ChromaDB'], ['Milvus'], ['FAISS'],
  ],
  'Cloud & Infrastructure': [
    ['AWS', 'amazonwebservices/amazonwebservices-original-wordmark'], ['Azure', 'azure/azure-original'],
    ['Google Cloud', 'googlecloud/googlecloud-original'], ['Docker', 'docker/docker-original'], ['Kubernetes', 'kubernetes/kubernetes-original'],
    ['Terraform', 'terraform/terraform-original'], ['GitHub Actions', 'github/github-original'], ['Linux', 'linux/linux-original'],
  ],
  'Databases & Storage': [
    ['PostgreSQL', 'postgresql/postgresql-original'], ['MongoDB', 'mongodb/mongodb-original'], ['MySQL', 'mysql/mysql-original'],
    ['Redis', 'redis/redis-original'], ['Firebase', 'firebase/firebase-original'], ['DynamoDB'], ['Oracle', 'oracle/oracle-original'], ['Cassandra', 'cassandra/cassandra-original'],
  ],
}
const icon = (path) => `https://cdn.jsdelivr.net/npm/devicon@2.16.0/icons/${path}.svg`

export default function Tech() {
  const [active, setActive] = useState('Frontend Development')

  return (
    <Section id="technology" className="bg-white">
      <div className="text-center">
        <Heading className="mx-auto">Technology Expertise</Heading>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-ink/70">We select proven tools across web, mobile, AI and cloud to create secure products that are practical to maintain and ready to grow.</p>
      </div>

      <div className="mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0" role="group" aria-label="Technology categories">
        {Object.keys(groups).map((name) => (
          <button key={name} onClick={() => setActive(name)} aria-pressed={name === active}
            className={`shrink-0 snap-start whitespace-nowrap rounded-full border px-6 py-3 font-medium transition ${name === active ? 'border-blue/30 bg-mist text-blue' : 'border-ink/15 hover:border-blue'}`}>{name}</button>
        ))}
      </div>

      <motion.ul key={active} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        className="mt-7 grid min-h-72 grid-cols-2 content-start gap-4 rounded-2xl bg-mist p-4 sm:grid-cols-3 sm:p-6 lg:grid-cols-6">
        {groups[active].map(([label, path]) => (
          <li key={label} className="flex flex-col items-center gap-3 rounded-xl bg-white px-3 py-6 text-center transition hover:-translate-y-1 hover:shadow-lg hover:shadow-blue/10">
            {path
              ? <img src={icon(path)} alt="" loading="lazy" className="size-11 object-contain" />
              : <span aria-hidden="true" className="grad grid size-11 place-items-center rounded-lg font-bold text-white">{label[0]}</span>}
            <span className="text-sm font-medium">{label}</span>
          </li>
        ))}
      </motion.ul>
    </Section>
  )
}