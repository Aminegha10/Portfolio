import Link from 'next/link'
import Image from'next/image' 
import {Card, CardHeader} from './ui/card'
import {Github, Link2Icon} from 'lucide-react'
import {Badge} from './ui/badge'
import {
  SiExpress,
  SiJava,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiSpringboot,
} from 'react-icons/si'

const technologyIcons = {
  'Next.js': SiNextdotjs,
  'Spring Boot': SiSpringboot,
  MySQL: SiMysql,
  Java: SiJava,
  'Node.js': SiNodedotjs,
  Express: SiExpress,
  MongoDB: SiMongodb,
  React: SiReact,
}

const ProjectCard = ({project}) => {
  const projectLink = project.isHosted === false ? '/not-hosted' : project.link

  return (
    <Card className='group overflow-hidden relative'>
      <CardHeader className='p-0'>
        {/* image */}
        <div className='relative w-full h-[300px] flex items-center justify-center bg-tertiary dark:bg-secondary/40 xl:bg-work_project_bg_light xl:bg-[110%] xl:dark:bg-work_project_bg_dark xl:bg-no-repeat overflow-hidden'>
            <Image 
            className='absolute bottom-0 shadow-2xl' 
            src={project.image} 
            width={247} 
            height={250} 
            alt='' 
            priority/>
            {/* btn links */}
            <div className='flex gap-x-4'>
                <Link href={projectLink} className='bg-secondary w-[54px] h-[54px] rounded-full flex justify-center items-center scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-200 '><Link2Icon className='text-white'/></Link>
                <Link href={project.github} className='bg-secondary w-[54px] h-[54px] rounded-full flex justify-center items-center scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-200 '><Github className='text-white'/></Link>
            </div>
        </div>
      </CardHeader>
      <div className='h-full px-8 py-6'>
        <div className='absolute top-4 left-5 right-5 flex items-center justify-between gap-2'>
          <Badge className='uppercase text-sm font-medium'>{project.category}</Badge>
          {project.category === 'fullstack' && project.stack?.length > 0 && (
            <div
              className='flex items-center gap-2 rounded-md bg-background/80 px-2 py-1 text-primary backdrop-blur-sm'
              role='group'
              aria-label='Technology stack'
            >
              {project.stack.map((technology) => {
                const Icon = technologyIcons[technology]

                return (
                  <span
                    key={technology}
                    title={technology}
                    role='img'
                    aria-label={technology}
                  >
                    {Icon ? <Icon size={20} aria-hidden='true' /> : technology}
                  </span>
                )
              })}
            </div>
          )}
        </div>
        <h4 className='h4 mb-1'>{project.name}</h4>
        <p className='text-muted-foreground text-lg'>{project.description}</p>
      </div>
    </Card>
  )
}

export default ProjectCard
