import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = fileURLToPath(new URL('../', import.meta.url))
const publicImages = join(root, 'public', 'images')
const uploads = 'https://www.ficode.com/wp-content/uploads/'
const unsplash = (id, size = 1800) => `https://images.unsplash.com/photo-${id}?fit=crop&w=${size}&q=85`
const devicon = 'https://cdn.jsdelivr.net/npm/devicon@2.16.0/icons/'

const assets = [
  { url: `${uploads}2025/08/ficodeNewlogo.webp`, path: 'logos/ficode-color.webp', width: 512, height: 256 },
  { url: `${uploads}2026/10/Ficode-logo-white.svg`, path: 'logos/ficode-white.svg' },
  { url: `${uploads}2024/12/Fav-icon.png`, path: 'logos/ficode-favicon.webp', width: 64, height: 64 },
  { url: `${uploads}2025/08/7eb4aeddda19fbe16df0ce8df7bb66824300bfd8-scaled-1.jpg`, path: 'photos/about-team.webp', width: 1200, height: 900 },
  { url: `${uploads}2026/11/British-gas.webp`, path: 'logos/british-gas.webp', width: 384, height: 224 },
  { url: `${uploads}2026/11/kone.webp`, path: 'logos/kone.webp', width: 384, height: 224 },
  { url: `${uploads}2026/11/spirent-logo.webp`, path: 'logos/spirent.webp', width: 384, height: 224 },
  { url: `${uploads}2025/03/opera-logo.png`, path: 'logos/opera.webp', width: 384, height: 224 },
  { url: `${uploads}2025/03/aptara-logo.png`, path: 'logos/aptara.webp', width: 384, height: 224 },
  { url: `${uploads}2025/03/mmob-logo.png`, path: 'logos/mmob.webp', width: 384, height: 224 },
  { url: `${uploads}2026/11/econowise.webp`, path: 'logos/econowise.webp', width: 384, height: 224 },
  { url: `${uploads}2026/11/raise-health.webp`, path: 'logos/raise-health.webp', width: 384, height: 224 },
  { url: `${uploads}2025/03/yourgp-logo.png`, path: 'logos/yourgp.webp', width: 384, height: 224 },
  { url: `${uploads}2026/05/aws-partner-v2.svg`, path: 'badges/aws-partner.svg' },
  { url: `${uploads}2026/10/certification-07.svg`, path: 'badges/openai-partner.svg' },
  { url: `${uploads}2025/08/Certification-05.svg`, path: 'badges/iso-certifications.svg' },
  { url: `${uploads}2025/08/Certification-01.svg`, path: 'badges/cyber-essentials.svg' },
  { url: `${uploads}2025/08/Certification-02.svg`, path: 'badges/clutch.svg' },
  { url: `${uploads}2025/08/Certification-03.svg`, path: 'badges/goodfirms.svg' },
  { url: `${uploads}2025/08/Certification-04.svg`, path: 'badges/greater-birmingham-chamber.svg' },

  { url: unsplash('1600880292203-757bb62b4baf'), path: 'photos/team-collaboration.webp', width: 1800, height: 1200 },
  { url: unsplash('1451187580459-43490279c0fa'), path: 'photos/cloud-infrastructure.webp', width: 1800, height: 1200 },
  { url: unsplash('1485827404703-89b55fcc595e'), path: 'photos/ai-automation.webp', width: 1800, height: 1200 },
  { url: unsplash('1498050108023-c5249f4df085'), path: 'photos/software-development.webp', width: 1728, height: 1152 },
  { url: unsplash('1519389950473-47ba0277781c'), path: 'photos/digital-transformation.webp', width: 1728, height: 1152 },
  { url: unsplash('1576091160399-112ba8d25d1d'), path: 'photos/clinical-imaging.webp', width: 1800, height: 1200 },
  { url: unsplash('1460925895917-afdab827c52f'), path: 'photos/revenue-platform.webp', width: 1800, height: 1200 },
  { url: unsplash('1486406146926-c627a92ad1ab'), path: 'photos/smart-building.webp', width: 1800, height: 1200 },
  { url: unsplash('1522071820081-009f0129c71c'), path: 'photos/teamwork.webp', width: 1800, height: 1200 },
  { url: unsplash('1677442136019-21780efad99a'), path: 'photos/ai-project.webp', width: 1600, height: 1200 },
  { url: unsplash('1552664730-d307ca884978'), path: 'photos/process-discovery.webp', width: 1728, height: 1152 },
  { url: unsplash('1581291518857-4e27b48ff24e'), path: 'photos/process-design.webp', width: 1728, height: 1152 },
  { url: unsplash('1556761175-b413da4baf72'), path: 'photos/client-meeting.webp', width: 1200, height: 900 },
  { url: unsplash('1550751827-4bd374c3f58b'), path: 'photos/cybersecurity.webp', width: 1200, height: 900 },
  { url: unsplash('1531403009284-440f080d1e12'), path: 'photos/project-planning.webp', width: 1200, height: 900 },
  { url: unsplash('1534536281715-e28d76689b4d'), path: 'photos/technical-support.webp', width: 1200, height: 900 },
  { url: unsplash('1534528741775-53994a69daeb', 240), path: 'photos/testimonial-claire.webp', width: 96, height: 96 },
  { url: unsplash('1506794778202-cad84cf45f1d', 240), path: 'photos/testimonial-dave.webp', width: 96, height: 96 },
  { url: unsplash('1500648767791-00dcc994a43e', 240), path: 'photos/testimonial-mark.webp', width: 96, height: 96 },
  { url: unsplash('1507003211169-0a1dd7228f2d', 240), path: 'photos/testimonial-chris.webp', width: 96, height: 96 },
]

const techIcons = [
  'react/react-original', 'nextjs/nextjs-original', 'vuejs/vuejs-original', 'angular/angular-original',
  'html5/html5-original', 'css3/css3-original', 'javascript/javascript-original', 'typescript/typescript-original',
  'threejs/threejs-original', 'svelte/svelte-original', 'tailwindcss/tailwindcss-original', 'redux/redux-original',
  'nodejs/nodejs-original', 'python/python-original', 'dot-net/dot-net-original', 'java/java-original',
  'spring/spring-original', 'php/php-original', 'laravel/laravel-original', 'go/go-original', 'ruby/ruby-original',
  'express/express-original', 'flutter/flutter-original', 'android/android-original', 'apple/apple-original',
  'swift/swift-original', 'kotlin/kotlin-original', 'tensorflow/tensorflow-original', 'pytorch/pytorch-original',
  'keras/keras-original', 'scikitlearn/scikitlearn-original', 'pandas/pandas-original', 'numpy/numpy-original',
  'amazonwebservices/amazonwebservices-original-wordmark', 'azure/azure-original', 'googlecloud/googlecloud-original',
  'docker/docker-original', 'kubernetes/kubernetes-original', 'terraform/terraform-original', 'github/github-original',
  'linux/linux-original', 'postgresql/postgresql-original', 'mongodb/mongodb-original', 'mysql/mysql-original',
  'redis/redis-original', 'firebase/firebase-original', 'oracle/oracle-original', 'cassandra/cassandra-original',
]

for (const path of techIcons) {
  assets.push({ url: `${devicon}${path}.svg`, path: `tech/${path.replace('/', '-')}.svg` })
}

const formatBytes = (bytes) => `${(bytes / 1024 / 1024).toFixed(2)} MiB`
let sourceBytes = 0
let outputBytes = 0
const failed = []

await mkdir(publicImages, { recursive: true })

for (const asset of assets) {
  try {
    const response = await fetch(asset.url, {
      signal: AbortSignal.timeout(30000),
      headers: { accept: 'image/avif,image/webp,image/svg+xml,image/*,*/*;q=0.8' },
    })
    if (!response.ok) throw new Error(`HTTP ${response.status} ${response.statusText}`)

    const input = Buffer.from(await response.arrayBuffer())
    if (input.length === 0) throw new Error('Empty response body')
    sourceBytes += input.length

    const outputPath = join(publicImages, asset.path)
    await mkdir(dirname(outputPath), { recursive: true })
    let output = input

    if (asset.path.endsWith('.svg')) {
      if (!input.toString('utf8', 0, 512).includes('<svg')) throw new Error('Response is not an SVG image')
    } else {
      output = await sharp(input, { limitInputPixels: 100_000_000 })
        .rotate()
        .resize({
          width: asset.width,
          height: asset.height,
          fit: 'inside',
          withoutEnlargement: true,
        })
        .webp({ quality: 75, effort: 5 })
        .toBuffer()
    }

    await writeFile(outputPath, output)
    outputBytes += output.length
    console.log(`OK ${asset.path}: ${formatBytes(input.length)} -> ${formatBytes(output.length)}`)
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    failed.push({ ...asset, message })
    console.error(`FAILED ${asset.path}: ${asset.url} (${message})`)
  }
}

console.log(`\nImages attempted: ${assets.length}`)
console.log(`Total downloaded source size: ${formatBytes(sourceBytes)} (${sourceBytes} bytes)`)
console.log(`Total local output size: ${formatBytes(outputBytes)} (${outputBytes} bytes)`)
console.log(`Total size reduction: ${formatBytes(Math.max(0, sourceBytes - outputBytes))} (${Math.max(0, sourceBytes - outputBytes)} bytes)`)

if (failed.length) {
  console.error(`\n${failed.length} image(s) failed to download or process:`)
  for (const asset of failed) console.error(`- ${asset.path}: ${asset.url} (${asset.message})`)
  process.exitCode = 1
}
