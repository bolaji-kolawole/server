-- CreateTable
CREATE TABLE `users` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `firstName` VARCHAR(191) NOT NULL,
    `lastName` VARCHAR(191) NOT NULL,
    `otherNames` VARCHAR(191) NULL,
    `email` VARCHAR(191) NOT NULL,
    `profilePictureLocation` VARCHAR(191) NULL,
    `dob` VARCHAR(191) NULL,
    `gender` VARCHAR(191) NULL,
    `password` VARCHAR(191) NOT NULL,
    `primaryPhoneId` VARCHAR(191) NULL,
    `primaryAddressId` VARCHAR(191) NULL,
    `status` VARCHAR(191) NOT NULL DEFAULT 'ACTIVATED',
    `externalId` VARCHAR(191) NOT NULL,
    `emailVerified` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL,
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `users_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

