import { PrismaClient } from '@prisma/client'
import { WeightClass, EventStatus, TimelineEventType, MedicalRecordType } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seeding...')

  // Clear existing data
  await prisma.medicalRecord.deleteMany()
  await prisma.fightTimelineEvent.deleteMany()
  await prisma.eventFighter.deleteMany()
  await prisma.notification.deleteMany()
  await prisma.team.deleteMany()
  await prisma.fighterAttributes.deleteMany()
  await prisma.fighter.deleteMany()
  await prisma.event.deleteMany()
  await prisma.referee.deleteMany()
  await prisma.user.deleteMany()

  console.log('🗑️  Cleared existing data')

  // Create users
  const users = await Promise.all([
    prisma.user.create({
      data: {
        email: 'admin@sportsmanager.com',
        username: 'admin',
        password: '$2b$10$rQJ8N5LmK9vX2wZ1yA3bC4dE5fG6hI7jK8lM9nO0pQ1rS2tU3vW4xY5z6',
        role: 'ADMIN'
      }
    }),
    prisma.user.create({
      data: {
        email: 'promoter@sportsmanager.com',
        username: 'promoter',
        password: '$2b$10$rQJ8N5LmK9vX2wZ1yA3bC4dE5fG6hI7jK8lM9nO0pQ1rS2tU3vW4xY5z6',
        role: 'PROMOTER'
      }
    }),
    prisma.user.create({
      data: {
        email: 'fighter@sportsmanager.com',
        username: 'fighter',
        password: '$2b$10$rQJ8N5LmK9vX2wZ1yA3bC4dE5fG6hI7jK8lM9nO0pQ1rS2tU3vW4xY5z6',
        role: 'FIGHTER'
      }
    })
  ])

  console.log('👥 Created users')

  // Create referees
  const referees = await Promise.all([
    prisma.referee.create({
      data: {
        name: 'John Smith',
        leniency: 60,
        foulsStrictness: 70,
        experience: 15,
        isActive: true
      }
    }),
    prisma.referee.create({
      data: {
        name: 'Maria Rodriguez',
        leniency: 40,
        foulsStrictness: 85,
        experience: 12,
        isActive: true
      }
    }),
    prisma.referee.create({
      data: {
        name: 'David Johnson',
        leniency: 75,
        foulsStrictness: 45,
        experience: 8,
        isActive: true
      }
    })
  ])

  console.log('👨‍⚖️  Created referees')

  // Create fighters with attributes and teams
  const fighters = []
  const weightClasses = Object.values(WeightClass)
  const nationalities = ['USA', 'Mexico', 'Brazil', 'UK', 'Japan', 'Russia', 'Cuba', 'Ukraine', 'Argentina', 'Thailand']

  for (let i = 0; i < 20; i++) {
    const weightClass = weightClasses[i % weightClasses.length]
    const nationality = nationalities[i % nationalities.length]
    const age = 20 + (i % 20)
    
    const fighter = await prisma.fighter.create({
      data: {
        name: `Fighter ${i + 1}`,
        age,
        nationality,
        weightClass,
        height: 160 + (i % 30), // 160-190 cm
        reach: 170 + (i % 25), // 170-195 cm
        record: {
          wins: Math.floor(Math.random() * 20) + 5,
          losses: Math.floor(Math.random() * 10),
          draws: Math.floor(Math.random() * 3),
          kos: Math.floor(Math.random() * 15) + 2
        },
        isRetired: false,
        isActive: true,
        morale: Math.floor(Math.random() * 40) + 60, // 60-100
        userId: users[2].id // Assign to fighter user
      }
    })

    // Create fighter attributes
    await prisma.fighterAttributes.create({
      data: {
        fighterId: fighter.id,
        technical: {
          punching: Math.floor(Math.random() * 30) + 70,
          kicking: Math.floor(Math.random() * 30) + 70,
          grappling: Math.floor(Math.random() * 30) + 70,
          footwork: Math.floor(Math.random() * 30) + 70,
          defense: Math.floor(Math.random() * 30) + 70,
          counterPunching: Math.floor(Math.random() * 30) + 70
        },
        mental: {
          confidence: Math.floor(Math.random() * 30) + 70,
          focus: Math.floor(Math.random() * 30) + 70,
          aggression: Math.floor(Math.random() * 30) + 70,
          discipline: Math.floor(Math.random() * 30) + 70,
          composure: Math.floor(Math.random() * 30) + 70,
          killerInstinct: Math.floor(Math.random() * 30) + 70
        },
        physical: {
          strength: Math.floor(Math.random() * 30) + 70,
          speed: Math.floor(Math.random() * 30) + 70,
          endurance: Math.floor(Math.random() * 30) + 70,
          reflexes: Math.floor(Math.random() * 30) + 70,
          power: Math.floor(Math.random() * 30) + 70,
          stamina: Math.floor(Math.random() * 30) + 70
        },
        cutResistance: Math.floor(Math.random() * 30) + 70,
        chin: Math.floor(Math.random() * 30) + 70,
        recovery: Math.floor(Math.random() * 30) + 70
      }
    })

    // Create team
    await prisma.team.create({
      data: {
        fighterId: fighter.id,
        trainer: `Trainer ${i + 1}`,
        cutman: `Cutman ${i + 1}`,
        style: ['Boxer', 'Brawler', 'Counter-puncher', 'Pressure fighter'][i % 4],
        loyalty: Math.floor(Math.random() * 30) + 70,
        experience: Math.floor(Math.random() * 20) + 5
      }
    })

    fighters.push(fighter)
  }

  console.log('🥊 Created fighters with attributes and teams')

  // Create events
  const events = await Promise.all([
    prisma.event.create({
      data: {
        name: 'Championship Night',
        date: new Date('2024-03-15T20:00:00Z'),
        venue: 'Madison Square Garden',
        city: 'New York',
        country: 'USA',
        status: EventStatus.SCHEDULED,
        sanctioning: 'WBC',
        maxWeight: 77.1, // Welterweight
        minWeight: 69.9,
        userId: users[1].id, // Promoter
        refereeId: referees[0].id
      }
    }),
    prisma.event.create({
      data: {
        name: 'Fight Night',
        date: new Date('2024-03-22T19:00:00Z'),
        venue: 'MGM Grand',
        city: 'Las Vegas',
        country: 'USA',
        status: EventStatus.SCHEDULED,
        sanctioning: 'WBA',
        maxWeight: 90.7, // Light Heavyweight
        minWeight: 79.4,
        userId: users[1].id,
        refereeId: referees[1].id
      }
    }),
    prisma.event.create({
      data: {
        name: 'International Showdown',
        date: new Date('2024-04-05T18:00:00Z'),
        venue: 'O2 Arena',
        city: 'London',
        country: 'UK',
        status: EventStatus.SCHEDULED,
        sanctioning: 'IBF',
        maxWeight: 66.7, // Lightweight
        minWeight: 61.2,
        userId: users[1].id,
        refereeId: referees[2].id
      }
    })
  ])

  console.log('🎭 Created events')

  // Create event fighters
  for (const event of events) {
    const eventFighters = fighters.slice(0, 4) // Take first 4 fighters for each event
    for (const fighter of eventFighters) {
      await prisma.eventFighter.create({
        data: {
          eventId: event.id,
          fighterId: fighter.id,
          weight: 70 + Math.random() * 10, // Random weight around weight class
          odds: 1.5 + Math.random() * 2 // Random odds between 1.5-3.5
        }
      })
    }
  }

  console.log('👥 Created event fighters')

  // Create timeline events for the first event
  const timelineEvents = [
    {
      eventId: events[0].id,
      time: 0,
      type: TimelineEventType.PRESS_CONFERENCE,
      title: 'Pre-Fight Press Conference',
      description: 'Fighters meet the media and make their final statements'
    },
    {
      eventId: events[0].id,
      time: 86400, // 24 hours before
      type: TimelineEventType.WEIGH_IN,
      title: 'Official Weigh-In',
      description: 'Fighters must make weight to compete'
    },
    {
      eventId: events[0].id,
      time: 172800, // 48 hours before
      type: TimelineEventType.MEDICAL_CHECK,
      title: 'Pre-Fight Medical Examination',
      description: 'Comprehensive health check for all fighters'
    },
    {
      eventId: events[0].id,
      time: 259200, // 72 hours before
      type: TimelineEventType.DRUG_TEST,
      title: 'Anti-Doping Test',
      description: 'Random drug testing for all participants'
    }
  ]

  for (const event of timelineEvents) {
    await prisma.fightTimelineEvent.create({
      data: {
        ...event,
        effect: {
          moraleChange: Math.floor(Math.random() * 10) - 5, // -5 to +5
          medicalIssues: [],
          weightIssues: []
        }
      }
    })
  }

  console.log('📅 Created timeline events')

  // Create medical records for some fighters
  const medicalRecords = [
    {
      fighterId: fighters[0].id,
      type: MedicalRecordType.CUT,
      severity: 30,
      description: 'Minor cut above left eye from sparring',
      diagnosis: 'Superficial laceration',
      treatment: 'Stitches and antibiotic ointment',
      recoveryTime: 7
    },
    {
      fighterId: fighters[1].id,
      type: MedicalRecordType.SPRAIN,
      severity: 45,
      description: 'Ankle sprain during training',
      diagnosis: 'Grade 1 ankle sprain',
      treatment: 'RICE protocol and physical therapy',
      recoveryTime: 14
    },
    {
      fighterId: fighters[2].id,
      type: MedicalRecordType.SUSPENSION,
      severity: 80,
      description: 'Suspended for 6 months due to failed drug test',
      diagnosis: 'Performance enhancing drug use',
      treatment: 'Mandatory counseling and clean period',
      recoveryTime: 180
    }
  ]

  for (const record of medicalRecords) {
    await prisma.medicalRecord.create({
      data: {
        ...record,
        date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000), // Random date within last 30 days
        isResolved: Math.random() > 0.5
      }
    })
  }

  console.log('🏥 Created medical records')

  // Create notifications
  const notifications = [
    {
      message: 'Fighter 1 missed weight by 2.5 lbs',
      title: 'Weight Miss Alert',
      type: 'WEIGHT_MISS',
      priority: 'HIGH',
      linkedFighter: fighters[0].id
    },
    {
      message: 'New medical clearance required for Fighter 3',
      title: 'Medical Update',
      type: 'MEDICAL_ISSUE',
      priority: 'MEDIUM',
      linkedFighter: fighters[2].id
    },
    {
      message: 'Championship Night event confirmed for March 15th',
      title: 'Event Confirmation',
      type: 'FIGHT_UPDATE',
      priority: 'MEDIUM',
      linkedEvent: events[0].id
    },
    {
      message: 'Drug test results cleared for all fighters',
      title: 'Drug Test Results',
      type: 'DRUG_TEST',
      priority: 'LOW'
    }
  ]

  for (const notification of notifications) {
    await prisma.notification.create({
      data: {
        ...notification,
        userId: users[1].id // Assign to promoter
      }
    })
  }

  console.log('🔔 Created notifications')

  console.log('✅ Database seeding completed successfully!')
  console.log(`📊 Created:`)
  console.log(`   - ${users.length} users`)
  console.log(`   - ${referees.length} referees`)
  console.log(`   - ${fighters.length} fighters`)
  console.log(`   - ${events.length} events`)
  console.log(`   - ${timelineEvents.length} timeline events`)
  console.log(`   - ${medicalRecords.length} medical records`)
  console.log(`   - ${notifications.length} notifications`)
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
